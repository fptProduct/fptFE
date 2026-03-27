import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import Breadcrumb from '../Components/Common/Breadcrumb'
import toast from 'react-hot-toast'
import { ScrollText, ShoppingCart, Sparkles } from 'lucide-react'

import Quantity from '../Components/Common/Quantity'
import { getProductDetail } from '../services/product/action'
import { useCart } from '../services/cart/hook'
import type { product } from '../services/product/type'
import { RouteNames } from '../services/app/route-names'

function resolveImageUrl(raw: unknown) {
  if (typeof raw !== 'string') return undefined
  const url = raw.trim()
  if (!url) return undefined
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url

  const env = import.meta.env as unknown as Record<string, string | boolean | undefined>
  const apiOrigin = (env.VITE_API_URL as string | undefined) ?? (env.REACT_PUBLIC_API_URL as string | undefined)
  if (apiOrigin && url.startsWith('/')) return `${apiOrigin}${url}`

  return url
}

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<product | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const { onAddToCart, loadingAddToCart } = useCart()

  const imageUrls = useMemo(() => {
    if (!product?.images?.length) return []
    return product.images.map((u) => resolveImageUrl(u)).filter(Boolean) as string[]
  }, [product])

  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setActiveImage(0)
  }, [product?.id, product?._id])

  /** Tự chuyển ảnh mỗi 4s (chỉ khi có nhiều hơn 1 ảnh) */
  useEffect(() => {
    if (imageUrls.length <= 1) return

    const timer = window.setInterval(() => {
      setActiveImage((prev) => (prev + 1) % imageUrls.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [imageUrls])

  useEffect(() => {
    if (!id) {
      setNotFound(true)
      setLoading(false)
      setProduct(null)
      return
    }

    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        setNotFound(false)
        const data = await getProductDetail(id)
        if (cancelled) return
        if (!data || !data.name) {
          setProduct(null)
          setNotFound(true)
          return
        }
        setProduct(data)
      } catch {
        if (!cancelled) {
          setProduct(null)
          setNotFound(true)
          toast.error('Không tải được thông tin gói dịch vụ.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [id])

  if (loading) {
    return (
      <section className="w-full max-w-5xl mx-auto px-4 py-10 text-left animate-pulse">
        <div className="h-4 w-40 bg-muted rounded mb-8" />
        <div className="border-4 border-double border-[#7a1f1f]/30 rounded-sm bg-[#fffcf7] p-6 md:p-10">
          <div className="h-10 bg-muted rounded w-3/4 mb-6" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-muted rounded" />
            <div className="space-y-3">
              <div className="h-24 bg-muted rounded" />
              <div className="h-12 bg-muted rounded w-1/2" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (notFound || !product) {
    return (
      <section className="w-full max-w-3xl mx-auto px-4 py-16 text-left space-y-6">
        <div className="border-4 border-double border-[#7a1f1f]/50 rounded-sm bg-[#fffcf7] p-8 text-center shadow-inner">
          <ScrollText className="w-12 h-12 mx-auto text-[#8b2500] opacity-80 mb-4" />
          <p className="text-lg font-semibold text-[#3d2317]">Không tìm thấy gói dịch vụ.</p>
          <p className="text-sm text-muted-foreground mt-2">Gói có thể đã ngừng cung cấp hoặc đường dẫn không đúng.</p>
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

  const mainSrc = imageUrls[activeImage] ?? ''
  const totalPrice = product.price * quantity

  const handleAddToCart = async () => {
    const itemId = String(product._id ?? product.id ?? '').trim()
    if (!itemId) {
      toast.error('Không tìm thấy mã sản phẩm để thêm vào giỏ hàng.')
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

  return (
    <section className="w-full max-w-5xl mx-auto px-4 text-left animate-fade-in">
      <Breadcrumb
        data={[
          { name: 'Trang chủ', link: RouteNames.Home },
          { name: product.name },
        ]}
        className="mb-6"
        linkClassName="!text-[#c89b3c]  text-sm font-medium transition-colors underline-offset-4 hover:underline"
        currentClassName="!text-accent text-sm font-semibold max-w-[min(100%,220px)] sm:max-w-md truncate"
        separatorClassName="opacity-50"
      />

      <article className="relative overflow-hidden rounded-sm border-4 border-double border-[#7a1f1f] bg-[#fffcf7] shadow-[0_12px_40px_-12px_rgba(60,20,10,0.35)]">
        {/* Vân giấy nhẹ */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <header className="relative bg-gradient-to-br from-[#5c1a1a] via-[#722f1f] to-[#4a1515] px-6 py-5 md:px-10 md:py-7 text-[#f5e6c8] border-b-4 border-[#c9a227]/40">
          <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#f5e6c8]/75 font-medium">
            Mâm cỗ Việt · Lễ vật trọn gói
          </p>
          <h1 className="mt-2 text-2xl md:text-4xl font-bold tracking-tight text-[#fff8e7] drop-shadow-sm font-serif">
            {product.name}
          </h1>
          {product.ceremonyTypes?.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.ceremonyTypes.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#c9a227]/50 bg-black/20 px-2.5 py-0.5 text-xs text-[#f5e6c8]"
                >
                  <Sparkles className="w-3 h-3 text-[#e8c547]" />
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </header>

        <div className="relative grid gap-0 md:grid-cols-[1.05fr_1fr] md:gap-0">
          {/* Ảnh */}
          <div className="border-b-4 border-[#c9a227]/25 md:border-b-0 md:border-r-4 bg-[#2a1810]/[0.03]">
            <div className="aspect-[4/3] md:aspect-auto md:min-h-[320px] relative">
              {mainSrc ? (
                <img
                  src={mainSrc}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[#efe8dc] text-[#6b5344] text-sm px-6 text-center">
                  Chưa có hình ảnh từ nhà cung cấp
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#c9a227]/20" />
            </div>
            {imageUrls.length > 1 ? (
              <div className="flex gap-2 overflow-x-auto p-3 md:p-4 bg-[#f7f0e6]/80 border-t border-[#c9a227]/20">
                {imageUrls.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border-2 transition-all ${
                      i === activeImage
                        ? 'border-[#8b2500] ring-2 ring-[#c9a227]/50'
                        : 'border-[#d4c4a8] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Nội dung */}
          <div className="flex flex-col justify-between p-4 md:p-10 space-y-8 bg-gradient-to-b from-[#fffcf7] to-[#faf3e8]">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#c9a227]/30 pb-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#6b5344]">Giá gói</p>
                  <p className="text-3xl md:text-4xl font-bold text-[#8b2500] tabular-nums">
                    {product.price.toLocaleString('vi-VN')}
                    <span className="text-lg md:text-xl font-semibold text-[#5c3d2e] ml-1">₫</span>
                  </p>
                </div>
                {product.packageTypes ? (
                  <p className="text-sm text-[#5c3d2e] max-w-xs sm:text-right">
                    <span className="font-semibold text-[#3d2317]">Loại gói: </span>
                    {product.packageTypes}
                  </p>
                ) : null}
              </div>

              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-[#3d2317] mb-3">
                  <ScrollText className="w-5 h-5 text-[#8b2500]" />
                  Giới thiệu
                </h2>
                <p className="text-[15px] leading-relaxed text-[#4a3728]">{product.description}</p>
              </div>

              {product.descriptionItems?.length ? (
                <div>
                  <h2 className="text-lg font-semibold text-[#3d2317] mb-3 border-l-4 border-[#c9a227] pl-3">
                    Lễ vật & nội dung gói
                  </h2>
                  <ul className="space-y-2.5">
                    {product.descriptionItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm text-[#4a3728] leading-snug before:content-['◇'] before:text-[#b8860b] before:shrink-0 before:font-serif"
                      >
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="rounded-sm border-2 border-[#c9a227]/40 bg-[#fff9f0]/90 p-5 space-y-4 shadow-sm">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-[#5c1a1a]">
                Đặt dịch vụ
              </h3>
              <ul className="text-sm text-[#4a3728] space-y-2 list-none">
                <li className="pl-0 before:content-['·'] before:mr-2 before:text-[#8b2500] before:font-bold">
                  Đặt trước tối thiểu 24 giờ để chuẩn bị đủ lễ vật.
                </li>
                <li className="before:content-['·'] before:mr-2 before:text-[#8b2500] before:font-bold">
                  Có thể điều chỉnh một số lễ vật theo phong tục gia đình.
                </li>
                <li className="before:content-['·'] before:mr-2 before:text-[#8b2500] before:font-bold">
                  Hỗ trợ bày mâm tận nơi (theo khu vực).
                </li>
              </ul>
              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-3">
                  <p className="text-sm font-semibold text-[#3d2317] whitespace-nowrap">Số lượng</p>
                  <Quantity value={quantity} onChange={setQuantity} min={1} max={99} />
                </div>

                <p className="text-sm text-[#4a3728]">
                  Tổng cộng:{' '}
                  <span className="font-semibold text-[#8b2500] tabular-nums">
                    {totalPrice.toLocaleString('vi-VN')} ₫
                  </span>
                </p>

                <div className='flex gap-3 flex-wrap'>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={loadingAddToCart}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-[#8b2500]/40 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#5c1a1a] hover:bg-[#8b2500]/5 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {loadingAddToCart ? 'Đang thêm...' : 'Thêm vào giỏ hàng'}
                  </button>

                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-sm bg-gradient-to-b from-[#9a2a2a] to-[#6b1515] px-5 py-2.5 text-sm font-semibold text-[#fff8e7] shadow-md border border-[#c9a227]/40 hover:from-[#a83232] hover:to-[#7a1c1c] transition-all"
                  >
                    Đặt gói này
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
