import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { ScrollText, Sparkles, ShoppingCart } from 'lucide-react'

import Breadcrumb from '../Components/Common/Breadcrumb'
import Quantity from '../Components/Common/Quantity'
import { getComboDetail } from '../services/combo/action'
import { useCart } from '../services/cart/hook'
import type { combo } from '../services/combo/type'
import { RouteNames } from '../services/app/route-names'
import defaultComboImg from '../assets/mam-co-img.png'

export function ComboDetailPage() {
  const { id } = useParams<{ id: string }>()

  const [comboDetail, setComboDetail] = useState<combo | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const { onAddToCart, loadingAddToCart } = useCart()

  const totalItems = comboDetail?.product?.length ?? 0
  const totalPrice = (comboDetail?.price ?? 0) * quantity

  const comboImageUrl =
    typeof comboDetail?.image === 'string' && comboDetail.image.trim()
      ? comboDetail.image.trim()
      : defaultComboImg

  const handleAddToCart = async () => {
    const itemId = String(comboDetail?.id ?? '').trim()
    if (!itemId) {
      toast.error('Không tìm thấy mã combo để thêm vào giỏ hàng.')
      return
    }

    try {
      await onAddToCart({ itemId, quantity })
      toast.success('Đã thêm vào giỏ hàng')
      window.dispatchEvent(new Event('cart:changed'))
    } catch {
      toast.error('Thêm vào giỏ hàng thất bại')
    }
  }

  useEffect(() => {
    if (!id) {
      setNotFound(true)
      setLoading(false)
      setComboDetail(null)
      return
    }

    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        setNotFound(false)
        const res = await getComboDetail({ id })
        if (cancelled) return

        // Backend có thể trả về dạng:
        // - { data: combo }
        // - hoặc trực tiếp combo
        const possibleComboCandidate: unknown =
          typeof res === 'object' && res !== null && 'data' in res
            ? (res as { data?: unknown }).data
            : res

        if (
          !possibleComboCandidate ||
          typeof possibleComboCandidate !== 'object' ||
          typeof (possibleComboCandidate as { name?: unknown }).name !== 'string'
        ) {
          setComboDetail(null)
          setNotFound(true)
          return
        }

        setComboDetail(possibleComboCandidate as combo)
      } catch {
        if (!cancelled) {
          setComboDetail(null)
          setNotFound(true)
          toast.error('Không tải được thông tin combo.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [id])

  const breadcrumbData = useMemo(() => {
    if (!comboDetail?.name) return [{ name: 'Trang chủ', link: RouteNames.Home }]
    return [
      { name: 'Trang chủ', link: RouteNames.Home },
      { name: comboDetail.name },
    ]
  }, [comboDetail?.name])

  if (loading) {
    return (
      <section className="w-full max-w-5xl mx-auto px-4 py-10 text-left animate-pulse">
        <div className="h-6 w-52 bg-muted rounded mb-6" />
        <div className="border-4 border-double border-[#7a1f1f]/30 rounded-sm bg-[#fffcf7] p-6 md:p-10 space-y-6">
          <div className="h-10 w-3/4 bg-muted rounded" />
          <div className="h-6 w-1/2 bg-muted rounded" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="h-48 bg-muted rounded" />
            <div className="space-y-3">
              <div className="h-6 bg-muted rounded w-full" />
              <div className="h-6 bg-muted rounded w-11/12" />
              <div className="h-6 bg-muted rounded w-10/12" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (notFound || !comboDetail) {
    return (
      <section className="w-full max-w-3xl mx-auto px-4 py-16 text-left space-y-6">
        <div className="border-4 border-double border-[#7a1f1f]/50 rounded-sm bg-[#fffcf7] p-8 text-center shadow-inner">
          <ScrollText className="w-12 h-12 mx-auto text-[#8b2500] opacity-80 mb-4" />
          <p className="text-lg font-semibold text-[#3d2317]">Không tìm thấy combo.</p>
          <p className="text-sm text-muted-foreground mt-2">
            Combo có thể đã ngừng cung cấp hoặc đường dẫn không đúng.
          </p>
          <Link
            to={RouteNames.Home}
            className="inline-flex mt-6 text-sm font-medium text-[#8b2500] hover:underline underline-offset-4"
          >
            ← Về trang chủ
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full max-w-5xl mx-auto px-4 text-left animate-fade-in">
      <Breadcrumb
        data={breadcrumbData}
        className="mb-6"
        linkClassName="!text-[#c89b3c] text-sm font-medium transition-colors underline-offset-4 hover:underline"
        currentClassName="!text-accent  text-sm font-semibold max-w-[min(100%,220px)] sm:max-w-md truncate"
        separatorClassName="opacity-50"
      />

      <article className="relative overflow-hidden rounded-sm border-4 border-double border-[#7a1f1f] bg-[#fffcf7] shadow-[0_12px_40px_-12px_rgba(60,20,10,0.35)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <header className="relative bg-gradient-to-br from-[#5c1a1a] via-[#722f1f] to-[#4a1515] px-6 py-6 md:px-10 md:py-7 text-[#f5e6c8] border-b-4 border-[#c9a227]/40">
          <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#f5e6c8]/75 font-medium">
            Mâm cỗ Việt · Combo cổ truyền
          </p>
          <h1 className="mt-2 text-2xl md:text-4xl font-bold tracking-tight text-[#fff8e7] drop-shadow-sm font-serif">
            {comboDetail.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-sm border border-[#c9a227]/50 bg-black/20 px-3 py-1 text-xs text-[#f5e6c8]">
              <Sparkles className="w-4 h-4 text-[#e8c547]" />
              {comboDetail.type}
            </span>
            <span className="text-2xl font-bold text-[#fff8e7] tabular-nums">
              {comboDetail.price.toLocaleString('vi-VN')} ₫
            </span>
          </div>

          <p className="mt-3 text-sm text-[#f5e6c8]/90">
            Gồm <span className="font-semibold">{totalItems}</span> lễ vật
          </p>
        </header>

        <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr] md:border-t border-[#c9a227]/10">
          <section className="p-4 md:p-6 space-y-8 bg-gradient-to-b from-[#fffcf7] to-[#faf3e8]">
            <figure className="rounded-sm border-2 border-[#c9a227]/35 bg-[#fff9f0]/80 p-2 shadow-sm">
              <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-[#2a1a14]">
                <img
                  src={comboImageUrl}
                  alt={comboDetail.name}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = defaultComboImg
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
            </figure>

            <div>
              <h2 className="text-lg font-semibold text-[#3d2317] mb-3 border-l-4 border-[#c9a227] pl-3">
                Lễ vật trong combo
              </h2>
              {comboDetail.product?.length ? (
                <ul className="space-y-2">
                  {comboDetail.product.map((p) => (
                    <li
                      key={p.id ?? p.name}
                      className="flex items-start gap-3 text-sm text-[#4a3728] leading-snug before:content-['◇'] before:text-[#b8860b] before:shrink-0 before:font-serif"
                    >
                      <span>{p.name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#4a3728]">Combo hiện chưa có danh sách lễ vật.</p>
              )}
            </div>

            <div className="rounded-sm border-2 border-[#c9a227]/40 bg-[#fff9f0]/90 p-5 space-y-2 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[#5c1a1a]">
                Phong thủy cổ truyền
              </h3>
              <ul className="text-sm text-[#4a3728] space-y-2 list-none">
                <li className="pl-0 before:content-['·'] before:mr-2 before:text-[#8b2500] before:font-bold">
                  Chọn đúng dịp để bày trí lễ vật trang nghiêm, thuận khí.
                </li>
                <li className="pl-0 before:content-['·'] before:mr-2 before:text-[#8b2500] before:font-bold">
                  Sắp xếp gọn gàng, sạch sẽ; hạn chế thay đổi giữa chừng.
                </li>
                <li className="pl-0 before:content-['·'] before:mr-2 before:text-[#8b2500] before:font-bold">
                  Gia chủ có thể nhờ tư vấn để phù hợp phong tục từng gia đình.
                </li>
              </ul>
            </div>
          </section>

          <aside className="p-4 md:p-6 bg-[#fffcf7] border-t md:border-l border-[#c9a227]/10 space-y-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[#5c1a1a]">
                Đặt dịch vụ
              </h3>
              <p className="text-sm text-[#4a3728]">
                Bạn sẽ được hỗ trợ chuẩn bị lễ vật theo combo đã chọn.
              </p>
            </div>

            <div className="rounded-sm border-2 border-[#c9a227]/40 bg-[#fff9f0]/90 p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#3d2317]">Tổng giá</span>
                <span className="text-lg font-bold text-[#8b2500] tabular-nums">
                  {totalPrice.toLocaleString('vi-VN')} ₫
                </span>
              </div>

              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-semibold text-[#3d2317] whitespace-nowrap">Số lượng</p>
                  <Quantity value={quantity} onChange={setQuantity} min={1} max={99} />
                </div>

                <div className="flex gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={loadingAddToCart}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-[#8b2500]/40 bg-transparent px-3 py-2.5 text-sm font-semibold text-[#5c1a1a] hover:bg-[#8b2500]/5 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {loadingAddToCart ? 'Đang thêm...' : 'Thêm vào giỏ hàng'}
                  </button>

                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-sm bg-gradient-to-b from-[#9a2a2a] to-[#6b1515] px-5 py-2.5 text-sm font-semibold text-[#fff8e7] shadow-md border border-[#c9a227]/40 hover:from-[#a83232] hover:to-[#7a1c1c] transition-all"
                  >
                    Đặt combo này
                  </button>
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground">
              * Nội dung phong thủy mang tính tham khảo. Vui lòng liên hệ để được tư vấn chi tiết theo dịp và vùng miền.
            </div>
          </aside>
        </div>
      </article>
    </section>
  )
}

