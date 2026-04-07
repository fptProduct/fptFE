
export type SignupRequest = {
  name: string
  email: string
  password: string
  phone: string
}

export type SignupResponse = {
  message: string
}

export type LoginRequest = {
  email: string
  password: string
}

export type User = {
  id: number
  name: string
  mail: string
}

export type LoginResponse = {
  message: string
  user: User
  token?: string
  accessToken?: string
  refreshToken?: string
}