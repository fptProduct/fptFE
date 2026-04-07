import { useMemo, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react'

import Breadcrumb from '../Components/Common/Breadcrumb'
import Quantity from '../Components/Common/Quantity'
import { debounce } from '../lib/debounce'
import { useCart } from '../services/cart/hook'
import { PaymentMethods } from '../services/payment/action'
import { RouteNames } from '../services/app/route-names'
import defaultCartImg from '../assets/mam-co-img.png'

function resolveCartImageUrl(raw: unknown) {
  if (typeof raw !== 'string') return ''
  const url = raw.trim()
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url
  const env = import.meta.env as unknown as Record<string, string | undefined>
  const apiOrigin = env.VITE_API_URL ?? env.REACT_PUBLIC_API_URL
  if (apiOrigin && url.startsWith('/')) return `${apiOrigin}${url}`
  return url
}

const DEPOSIT_RATE = 0.5
type ApiErrorLike = {
  response?: { data?: { message?: unknown } }
  message?: unknown
}

export default function PaymentPage() {
  const {
    cartItems,
    loadingCart,
    onDeleteCart,
    loadingDeleteCart,
    onUpdateCart,
  } = useCart()

  const [checkingOut, setCheckingOut] = useState(false)
  const [localQuantities, setLocalQuantities] = useState<Record<string, number>>({})
  const [, setUpdatingQuantityIds] = useState<string[]>([])
  const isAuthed = typeof window !== 'undefined' && Boolean(localStorage.getItem('token'))

  const subtotal = useMemo(
    () => cartItems.reduce((s, row) => s + (Number.isFinite(row.lineTotal) ? row.lineTotal : 0), 0),
    [cartItems],
  )
  const depositAmount = useMemo(() => Math.round(subtotal * DEPOSIT_RATE), [subtotal])

  const updateQuantityApi = useCallback(
    async (itemId: string, nextQuantity: number, fallbackQuantity: number) => {
      setUpdatingQuantityIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]))
      try {
        await onUpdateCart({ itemId, quantity: nextQuantity })
      } catch {
        setLocalQuantities((prev) => ({ ...prev, [itemId]: fallbackQuantity }))
        toast.error('Không cập nhật được số lượng.')
      } finally {
        setUpdatingQuantityIds((prev) => prev.filter((id) => id !== itemId))
        setLocalQuantities((prev) => {
          const next = { ...prev }
          delete next[itemId]
          return next
        })
      }
    },
    [onUpdateCart],
  )

  const debouncedUpdateQuantity = useMemo(
    () => debounce(updateQuantityApi, 450),
    [updateQuantityApi],
  )

  useEffect(() => {
    return () => debouncedUpdateQuantity.cancel()
  }, [debouncedUpdateQuantity])

  const handleQuantityChange = useCallback(
    (itemId: string, nextQuantity: number, currentQuantity: number) => {
      if (nextQuantity === currentQuantity) return
      setLocalQuantities((prev) => ({ ...prev, [itemId]: nextQuantity }))
      debouncedUpdateQuantity(itemId, nextQuantity, currentQuantity)
    },
    [debouncedUpdateQuantity],
  )

  const handleRemove = useCallback(
    async (itemId: string) => {
      try {
        await onDeleteCart({ itemId })
        setLocalQuantities((prev) => {
          const next = { ...prev }
          delete next[itemId]
          return next
        })
        toast.success('Đã xóa khỏi giỏ hàng')
      } catch {
        toast.error('Không xóa được sản phẩm.')
      }
    },
    [onDeleteCart],
  )

  const handleCheckout = async () => {
    setCheckingOut(true)
    try {
      const res = await PaymentMethods()
      if (res.checkoutUrl) {
        window.location.href = res.checkoutUrl
        return
      }
      toast.error('Không lấy được link thanh toán.')
    } catch (error) {
      const msg =
        (error as ApiErrorLike)?.response?.data?.message ??
        (error as ApiErrorLike)?.message ??
        'Không thể khởi tạo thanh toán.'
      toast.error(String(msg))
    } finally {
      setCheckingOut(false)
    }
  }

  if (!isAuthed) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 py-12">
        <Breadcrumb
          data={[
            { name: 'Trang chủ', link: RouteNames.Home },
            { name: 'Thanh toán' },
          ]}
          className="mb-6 text-sm"
        />
        <div className="rounded-2xl border border-[#c9a227]/35 bg-[#fffaf1] p-8 text-center shadow-sm">
          <p className="text-base font-semibold text-[#3d2317]">Vui lòng đăng nhập để thanh toán</p>
          <p className="mt-2 text-sm text-[#6b5344]">Giỏ hàng của bạn được lưu theo tài khoản.</p>
          <Link
            to={RouteNames.Login}
            className="mt-6 inline-flex rounded-xl bg-[#8b2500] px-6 py-2.5 text-sm font-semibold text-[#fff8e7] hover:bg-[#6d1d00]"
          >
            Đăng nhập
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-8 md:py-10">
      <Breadcrumb
        data={[
          { name: 'Trang chủ', link: RouteNames.Home },
          { name: 'Sản phẩm', link: RouteNames.Products },
          { name: 'Thanh toán' },
        ]}
        className="mb-6 text-sm"
      />

      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-bold text-[#3d2317] md:text-3xl">Thanh toán</h1>
        <Link to={RouteNames.Products} className="text-sm font-medium text-[#8b2500] hover:underline">
          ← Tiếp tục mua
        </Link>
      </div>

      <div
        className="mb-6 flex gap-3 rounded-xl border border-[#c9a227]/45 bg-gradient-to-r from-[#fff8ed] to-[#fff3e0] p-4 shadow-sm"
        role="note"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" aria-hidden />
        <div className="text-sm leading-relaxed text-[#5c3d2e]">
          <p className="font-semibold text-[#3d2317]">Lưu ý thanh toán</p>
          <p className="mt-1">
            Để xác nhận đơn, quý khách vui lòng <strong className="text-[#8b2500]">cọc 50%</strong> tổng giá trị
            giỏ hàng (tạm tính). Phần còn lại thanh toán khi nhận mâm cỗ / theo thỏa thuận. Số tiền cọc cụ thể
            hiển thị ở khung bên phải.
          </p>
        </div>
      </div>

      {loadingCart ? (
        <div className="flex items-center justify-center gap-2 py-20 text-[#6b5344]">
          <Loader2 className="h-8 w-8 animate-spin text-[#8b2500]" aria-hidden />
          <span>Đang tải giỏ hàng…</span>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="rounded-2xl border border-[#c9a227]/30 bg-[#fffaf1] p-10 text-center">
          <p className="font-medium text-[#3d2317]">Giỏ hàng đang trống</p>
          <p className="mt-1 text-sm text-[#6b5344]">Thêm món vào giỏ để tiến hành thanh toán.</p>
          <Link
            to={RouteNames.Products}
            className="mt-6 inline-flex rounded-xl bg-[#8b2500] px-6 py-2.5 text-sm font-semibold text-[#fff8e7] hover:bg-[#6d1d00]"
          >
            Xem sản phẩm & combo
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_min(100%,380px)] lg:items-start">
          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[#8b7355]">Đơn hàng của bạn</h2>
            <ul className="space-y-3">
              {cartItems.map((item) => {
                const imgSrc = resolveCartImageUrl(item.image) || defaultCartImg
                const title = item.name?.trim() || item.type
                const displayQuantity = localQuantities[item.itemId] ?? item.quantity
                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 rounded-xl border border-[#c9a227]/35 bg-[#fffaf1] p-3 shadow-sm sm:gap-4 sm:p-4"
                  >
                    <img
                      src={imgSrc}
                      alt={title}
                      className="size-20 shrink-0 rounded-lg object-cover ring-1 ring-[#c9a227]/25 sm:size-24"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = defaultCartImg
                      }}
                    />
                    <div className="min-w-0 flex-1 text-left">
                      <p className="font-semibold text-[#3d2317] line-clamp-2">{title}</p>
                      <p className="mt-0.5 text-xs text-[#6b5344]">
                        {item.type}
                        {item.unitPrice ? (
                          <span className="text-[#9a8878]">
                            {' '}
                            · Đơn giá {item.unitPrice.toLocaleString('vi-VN')} ₫
                          </span>
                        ) : null}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center justify-start gap-3">
                        <Quantity
                          value={displayQuantity}
                          onChange={(q) => void handleQuantityChange(item.itemId, q, item.quantity)}
                          min={1}
                          max={999}
                          className=""
                        />
                        <button
                          type="button"
                          onClick={() => void handleRemove(item.itemId)}
                          disabled={loadingDeleteCart}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#c9a227]/40 px-3 py-2 text-xs font-medium text-[#8b2500] hover:bg-[#8b2500]/8 disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden />
                          Xóa
                        </button>
                      </div>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-xs text-[#6b5344]">Thành tiền</p>
                      <p className="text-lg font-bold tabular-nums text-[#8b2500]">
                        {item.lineTotal.toLocaleString('vi-VN')} ₫
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24">
            <div className="w-full rounded-2xl border border-[#c9a227]/40 bg-[#fffdf9] p-5 shadow-[0_8px_28px_-12px_rgba(61,35,23,0.18)]">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#8b7355]">Tóm tắt</h2>
              <div className="mt-4 space-y-2 overflow-hidden rounded-lg border border-[#c9a227]/20 bg-[#fff8ed] p-3 text-left">
                {cartItems.map((item) => {
                  const title = item.name?.trim() || item.type
                  return (
                    <div
                      key={item.id}
                      className="grid grid-cols-[minmax(0,1fr)_3rem_minmax(6.5rem,auto)] items-center gap-2 text-sm"
                    >
                      <p className="truncate text-left text-[#4a3728]" title={title}>
                        {title}
                      </p>
                      <span className="text-right tabular-nums text-[#6b5344]">x{item.quantity}</span>
                      <span className="text-right font-medium tabular-nums text-[#3d2317] whitespace-nowrap">
                        {item.lineTotal.toLocaleString('vi-VN')} ₫
                      </span>
                    </div>
                  )
                })}
              <div className='w-full h-[1px] bg-[#c9a227]/25'></div>
              <div className="flex justify-between gap-4 text-[#4a3728]">
                  <dt>Tạm tính</dt>
                  <dd className="font-semibold tabular-nums text-[#3d2317]">
                    {subtotal.toLocaleString('vi-VN')} ₫
                  </dd>
                </div>
              </div>

              <dl className="mt-2 space-y-3 text-sm">
                
                <div className="flex justify-between gap-4 rounded-lg bg-[#8b2500]/8 px-3 py-2 text-[#3d2317]">
                  <dt className="font-medium">Cọc 50%</dt>
                  <dd className="font-bold tabular-nums text-[#8b2500]">
                    {depositAmount.toLocaleString('vi-VN')} ₫
                  </dd>
                </div>
                <p className="text-xs leading-relaxed text-[#6b5344]">
                  Số tiền cọc tương ứng một nửa tổng giá trị hiện tại. Giá cuối có thể điều chỉnh theo xác nhận
                  đơn.
                </p>
              </dl>
              <button
                type="button"
                disabled={checkingOut || cartItems.length === 0}
                onClick={handleCheckout}
                className="mt-5 w-full rounded-xl bg-[#8b2500] py-3.5 text-sm font-semibold text-[#fff8e7] shadow-sm transition hover:bg-[#6d1d00] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {checkingOut ? 'Đang xử lý…' : 'Thanh toán'}
              </button>
              <p className="mt-3 text-center text-[11px] text-[#9a8878]">
                Hotline hỗ trợ: <span className="font-semibold text-[#8b2500]">1900 1234</span>
              </p>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
