import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'

import InputField from '../Common/InputField'
import { Login } from '../../services/auth/action'
import mamCoImg from '../../assets/mam-co-img.png'

type LoginValues = {
  email: string
  password: string
}

type ApiErrorLike = {
  response?: { data?: { message?: unknown } }
  message?: unknown
}

export function LoginForm() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>()

  const onSubmit = async (values: LoginValues) => {
    try {
      const res = await Login(values as Record<string, string>)
      toast.success( 'Đăng nhập thành công')

      const token = res.token ?? res.accessToken
      if (token) localStorage.setItem('token', token)
      if (res.user) localStorage.setItem('user', JSON.stringify(res.user))

      window.dispatchEvent(new Event('auth:changed'))

      navigate('/')
    } catch (err) {
      const e = err as ApiErrorLike & { response?: { status?: number; data?: { message?: unknown } } }

      if (e.response?.status === 400) {
        toast.error('Tài khoản hoặc mật khẩu không hợp lệ')
        return
      }

      const msg = e.response?.data?.message ?? e.message ?? 'Đăng nhập thất bại. Vui lòng thử lại.'
      toast.error(String(msg))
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
          </form>
        </div>
      </div>
    </section>
  )
}


