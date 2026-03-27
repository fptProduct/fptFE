import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'

import InputField from '../Components/Common/InputField'
import { Login } from '../services/auth/action'
import mamCoImg from '../assets/mam-co-img.png'

type LoginValues = {
  email: string
  password: string
}

type ApiErrorLike = {
  response?: { data?: { message?: unknown } }
  message?: unknown
}

export function LoginPage() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>()

  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)

  const onSubmit = async (values: LoginValues) => {
    setSubmitError(null)
    setSubmitSuccess(null)

    try {
      const res = await Login(values as Record<string, string>)
      setSubmitSuccess(res.message)

      const token = res.token ?? res.accessToken
      if (token) localStorage.setItem('token', token)
      if (res.user) localStorage.setItem('user', JSON.stringify(res.user))

      window.dispatchEvent(new Event('auth:changed'))

      navigate('/')
    } catch (err) {
      const e = err as ApiErrorLike
      const msg = e.response?.data?.message ?? e.message ?? 'Đăng nhập thất bại. Vui lòng thử lại.'
      setSubmitError(String(msg))
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row overflow-hidden rounded-2xl">
        <div className="md:w-1/2">
          <img
            src={mamCoImg}
            alt="Mâm cỗ Việt"
            className="w-full h-64 md:h-full object-cover"
          />
        </div>

        <div className="flex-1 p-6 md:p-10">
          <div className="space-y-2 text-center md:text-left mb-6">
            <h1 className="text-2xl font-semibold">Đăng nhập</h1>
            <p className="text-sm text-muted-foreground">
              Đăng nhập để đặt dịch vụ và quản lý lịch sử đơn hàng.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <InputField<LoginValues>
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              register={register}
              error={errors.email}
              required
            />

            <InputField<LoginValues>
              label="Mật khẩu"
              name="password"
              type="password"
              placeholder="Nhập mật khẩu"
              register={register}
              error={errors.password}
              required
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Đang xử lý...' : 'Đăng nhập'}
            </button>

            <p className="text-xs text-center md:text-left text-muted-foreground">
              Chưa có tài khoản?{' '}
              <Link to="/signup" className="text-primary hover:underline">
                Đăng ký ngay
              </Link>
            </p>

            {submitError && (
              <p className="text-sm text-red-600 text-center md:text-left">{submitError}</p>
            )}
            {submitSuccess && (
              <p className="text-sm text-green-600 text-center md:text-left">{submitSuccess}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}


