import axios from 'axios'
import toast from 'react-hot-toast'

import { RouteNames } from '../services/app/route-names'

function getApiBaseUrl() {
  const env = import.meta.env as unknown as Record<string, string | undefined>
  // Dev: ưu tiên gọi relative `/api` để đi qua Vite proxy, tránh CORS
  if (env.DEV) return ''
  return env.VITE_API_URL ?? env.REACT_PUBLIC_API_URL ?? ''
}

export const api = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  // Lấy token đã lưu sau khi đăng nhập và đính kèm cho các API cần auth.
  if (typeof window !== 'undefined') {
    const token = window.localStorage.getItem('token')
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

/** Tránh xử lý lặp khi nhiều request cùng lúc trả 401. */
let handlingExpiredSession = false

function isAuthLoginOrRegisterUrl(url: string | undefined) {
  if (!url) return false
  return url.includes('/api/auth/login') || url.includes('/api/auth/register')
}

function clearSessionAndNotifyExpired() {
  if (typeof window === 'undefined') return
  if (!window.localStorage.getItem('token')) return
  if (handlingExpiredSession) return
  handlingExpiredSession = true

  window.localStorage.removeItem('token')
  window.localStorage.removeItem('user')
  window.dispatchEvent(new Event('auth:changed'))
  toast.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.')

  const path = window.location.pathname
  if (path === RouteNames.Login) {
    handlingExpiredSession = false
    return
  }
  window.location.assign(RouteNames.Login)
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const url = String(error.config?.url ?? '')

    if (
      status === 401 &&
      typeof window !== 'undefined' &&
      !isAuthLoginOrRegisterUrl(url)
    ) {
      clearSessionAndNotifyExpired()
    }

    return Promise.reject(error)
  },
)

