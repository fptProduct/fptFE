import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'

import InputField from '../Components/Common/InputField'
import { Signup } from '../services/auth/action'
import mamCoImg from '../assets/mam-co-img.png'

type SignUpValues = {
  name: string
  email: string
  phone: string
  password: string
}

type ApiErrorLike = {
  response?: { data?: { message?: unknown } }
  message?: unknown
}

export function SignUpPage() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>()

  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null)

  const onSubmit = async (values: SignUpValues) => {
    setSubmitError(null)
    setSubmitSuccess(null)

    try {
      const res = await Signup(values as Record<string, string>)
      setSubmitSuccess(res.message)
      navigate('/login')
    } catch (err) {
      const e = err as ApiErrorLike
      const msg = e.response?.data?.message ?? e.message ?? 'Đăng ký thất bại. Vui lòng thử lại.'
      setSubmitError(String(msg))
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row overflow-hidden rounded-2xl border bg-card/80 shadow-sm">
        <div className="md:w-1/2">
          <img
            src={mamCoImg}
            alt="Mâm cỗ Việt"
            className="w-full h-64 md:h-full object-cover"
          />
        </div>

        <div className="flex-1 p-6 md:p-10">
          <div className="space-y-2 text-center md:text-left mb-6">
            <h1 className="text-2xl font-semibold">Đăng ký</h1>
            <p className="text-sm text-muted-foreground">
              Tạo tài khoản để đặt dịch vụ nhanh hơn và lưu thông tin liên hệ.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <InputField<SignUpValues>
              label="Họ và tên"
              name="name"
              type="text"
              placeholder="Nguyễn Văn A"
              register={register}
              error={errors.name}
              required
            />

            <InputField<SignUpValues>
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              register={register}
              error={errors.email}
              required
            />

            <InputField<SignUpValues>
              label="Số điện thoại"
              name="phone"
              type="tel"
              placeholder="0901234567"
              register={register}
              error={errors.phone}
              required
            />

            <InputField<SignUpValues>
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
              {isSubmitting ? 'Đang xử lý...' : 'Đăng ký'}
            </button>

            <p className="text-xs text-center md:text-left text-muted-foreground">
              Đã có tài khoản?{' '}
              <Link to="/login" className="text-primary hover:underline">
                Đăng nhập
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


