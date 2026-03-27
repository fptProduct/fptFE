import { api } from '../../lib/axios'
import { LoginEndPoints } from './constant'
import type { LoginResponse, SignupResponse } from './type'


export async function Signup(values: Record<string, string>) {
  const res = await api.post<SignupResponse>(LoginEndPoints.Signup, values)
  return res.data
}

export async function Login(values: Record<string, string>) {
  const res = await api.post<LoginResponse>(LoginEndPoints.Login, values)
  return res.data
}


