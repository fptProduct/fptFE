import Axios from "axios";

import { AppActions } from "@/services/app/actions";
import { CURRENT_PATH } from "@/services/app/constants";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";
import { AuthActions } from "@/services/auth/actions";

const axios = Axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
});

// Separate Axios instance WITHOUT 401 interceptor for logout to avoid infinite loop
export const axiosWithoutInterceptor = Axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
});

// Flag to track if refresh is in progress
let isRefreshing = false;
// Queue to store failed requests while refreshing
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
}> = [];

// Process failed requests after successful refresh
const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

// Response interceptor to handle 401 and refresh token
axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If refresh is in progress, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return axios(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = AppActions.getRefreshToken();

      if (refreshToken) {
        try {
          // Use AuthActions.RefreshToken to reuse existing logic
          const response = await AuthActions.RefreshToken(refreshToken);

          const { accessToken, refreshToken: newRefreshToken } =
            response.payload;

          // Update tokens in localStorage
          AppActions.setAccessToken(accessToken);
          AppActions.setRefreshToken(newRefreshToken);

          // Update axios default headers
          axios.defaults.headers.common["Authorization"] =
            `Bearer ${accessToken}`;

          // Process queued requests
          processQueue(null, accessToken);

          // Update the original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;

          // Retry the original request
          return axios(originalRequest);
        } catch (refreshError) {
          // Refresh token failed, process queue with error
          processQueue(refreshError, null);

          const currentPath = `${location.pathname}${location.search}${location.hash}`;
          if (location.pathname !== RouteNames.SignIn) {
            localStorage.setItem(CURRENT_PATH, currentPath);
          }

          Logout();

          if (location.pathname !== RouteNames.SignIn) {
            window.location.replace(RouteNames.SignIn);
          }
        } finally {
          isRefreshing = false;
        }
      } else {
        // No refresh token, logout user
        const currentPath = `${location.pathname}${location.search}${location.hash}`;
        if (location.pathname !== RouteNames.SignIn) {
          localStorage.setItem(CURRENT_PATH, currentPath);
        }

        Logout();

        if (location.pathname !== RouteNames.SignIn) {
          window.location.replace(RouteNames.SignIn);
        }
      }
    }

    return Promise.reject(error);
  },
);

export default axios;

export const setAxiosToken = (token: string | null) => {
  if (token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common["Authorization"];
  }
};

export const setAxiosTokenWithoutInterceptor = (token: string | null) => {
  if (token) {
    axiosWithoutInterceptor.defaults.headers.common["Authorization"] =
      `Bearer ${token}`;
  } else {
    delete axiosWithoutInterceptor.defaults.headers.common["Authorization"];
  }
};
