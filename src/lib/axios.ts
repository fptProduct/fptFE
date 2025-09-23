import Axios from "axios";

import { CURRENT_PATH } from "@/services/app/constants";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";

const axios = Axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
});

// Separate Axios instance WITHOUT 401 interceptor for logout to avoid infinite loop
export const axiosWithoutInterceptor = Axios.create({
  baseURL: import.meta.env.VITE_PUBLIC_API_URL,
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentPath = `${location.pathname}${location.search}${location.hash}`;
      if (location.pathname !== RouteNames.SignIn) {
        localStorage.setItem(CURRENT_PATH, currentPath);
      }

      Logout();

      if (location.pathname !== RouteNames.SignIn) {
        window.location.replace(RouteNames.SignIn);
      }
    }

    return Promise.reject(error);
  },
);

export default axios;

export const setAxiosToken = (token: string | null) => {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};
