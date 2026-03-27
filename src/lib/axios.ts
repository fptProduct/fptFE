import axios from 'axios'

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

