import { useEffect, useRef, useState } from 'react'
import HeroSection from '../Components/Home/HeroSection'
import { BadgePercent } from 'lucide-react'
import CardItem from '../Components/Home/CardItem'
import CardItemCombo from '../Components/ComboSection/CardItemCombo'
import { Link } from 'react-router-dom'

import { getProducts } from '../services/product/action'
import type { product } from '../services/product/type'
import { getCombos } from '../services/combo/action'
import type { combo } from '../services/combo/type'

function resolveImageUrl(raw: unknown) {
  if (typeof raw !== 'string') return undefined
  const url = raw.trim()
  if (!url) return undefined
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url

  // Nếu backend trả đường dẫn tương đối kiểu `/uploads/a.jpg` thì cần prefix host API
  const env = import.meta.env as unknown as Record<string, string | boolean | undefined>
  const apiOrigin = (env.VITE_API_URL as string | undefined) ?? (env.REACT_PUBLIC_API_URL as string | undefined)
  if (apiOrigin && url.startsWith('/')) return `${apiOrigin}${url}`

  return url
}

type UiProduct = {
  id: string
  name: string
  description: string
  price: number
  image: string
}

function ProductSlider({ products }: { products: UiProduct[] }) {
  const listRef = useRef<HTMLDivElement | null>(null)

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = listRef.current
    if (!container) return
    const cardWidth = container.firstElementChild?.clientWidth ?? 300
    const gap = 24
    const delta = (cardWidth + gap) * (direction === 'right' ? 1 : -1)
    container.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div
        ref={listRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth scrollbar-hidden"
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="min-w-[260px] md:min-w-[280px] lg:min-w-[320px] snap-start"
          >
            <CardItem
              id={p.id}
              name={p.name}
              description={p.description}
              price={p.price}
              image={p.image}
            />
          </div>
        ))}
      </div>

      {products.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            className="absolute left-[-12px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center rounded-full bg-primary/90 p-2 text-primary-foreground hover:bg-primary shadow"
            aria-label="Xem gói trước"
          >
            <img src="/src/assets/arrow-left-icon.svg" alt="" className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            className="absolute right-[-12px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center rounded-full bg-primary/90 p-2 text-primary-foreground hover:bg-primary shadow"
            aria-label="Xem gói sau"
          >
            <img src="/src/assets/arrow-right-icon.svg" alt="" className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  )
}

function ComboSlider({ items }: { items: combo[] }) {
  const listRef = useRef<HTMLDivElement | null>(null)

  const scrollByAmount = (direction: 'left' | 'right') => {
    const container = listRef.current
    if (!container) return
    const cardWidth = container.firstElementChild?.clientWidth ?? 300
    const gap = 24
    const delta = (cardWidth + gap) * (direction === 'right' ? 1 : -1)
    container.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div
        ref={listRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth scrollbar-hidden"
      >
        {items.map((item, idx) => (
          <div
            key={String(item.id ?? idx)}
            className="min-w-[260px] md:min-w-[280px] lg:min-w-[320px] snap-start"
          >
            <CardItemCombo item={item} />
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => scrollByAmount('left')}
            className="absolute left-[-12px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center rounded-full bg-primary/90 p-2 text-primary-foreground hover:bg-primary shadow"
            aria-label="Xem gói trước"
          >
            <img src="/src/assets/arrow-left-icon.svg" alt="" className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('right')}
            className="absolute right-[-12px] top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center rounded-full bg-primary/90 p-2 text-primary-foreground hover:bg-primary shadow"
            aria-label="Xem gói sau"
          >
            <img src="/src/assets/arrow-right-icon.svg" alt="" className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  )
}

export function HomePage() {
  const [products, setProducts] = useState<product[]>([])
  const [loadingProducts, setLoadingProducts] = useState(true)

  const [combos, setCombos] = useState<combo[]>([])
  const [loadingCombos, setLoadingCombos] = useState(true)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoadingProducts(true)
        const res = await getProducts()
        if (!cancelled) setProducts(res.data ?? [])
      } catch {
        if (!cancelled) setProducts([])
      } finally {
        if (!cancelled) setLoadingProducts(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoadingCombos(true)
        const res = await getCombos()
        if (!cancelled) setCombos(res.data ?? [])
      } catch {
        if (!cancelled) setCombos([])
      } finally {
        if (!cancelled) setLoadingCombos(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const uiProducts: UiProduct[] = products.map((p, idx) => ({
    id: String(p._id ?? p.id ?? idx),
    name: p.name,
    description: p.description,
    price: p.price,
    image: resolveImageUrl(Array.isArray(p.images) ? p.images[0] : undefined) ?? '',
  }))

  return (
    <section className="space-y-8 animate-fade-in">
      <HeroSection />
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-left animate-slide-in-left-fade">
          <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">
            Dịch vụ đặt <span className="text-primary">đồ cúng trọn gói</span>
          </h1>
          <p className="text-muted-foreground">
            Chuẩn bị mâm cúng đầy đủ, đúng phong tục cho mọi dịp: khai trương, động thổ, thôi nôi,
            cưới hỏi... Giao đúng giờ, hỗ trợ bày biện tận nơi.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Đặt lịch ngay
            </Link>
            <a
              href="tel:19001234"
              className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium hover:bg-accent"
            >
              Gọi tư vấn 1900 1234
            </a>
          </div>
        </div>
        <div className="rounded-xl bg-card/80 shadow-sm p-6 space-y-3 text-left backdrop-blur-sm">
          <p className="font-semibold">Cam kết dịch vụ</p>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>Đủ lễ vật theo danh sách đã tư vấn</li>
            <li>Giao hàng đúng giờ, đúng địa chỉ</li>
            <li>Hỗ trợ bày biện mâm cúng tận nơi</li>
            <li>Hoàn tiền 100% nếu không đúng cam kết</li>
          </ul>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Gói dịch vụ 
            <span className="text-primary"> nổi bật</span>
          </h2>
        </div>
        {/* Slider cards */}
        {loadingProducts ? (
          <p className="text-sm text-muted-foreground text-left">Đang tải sản phẩm...</p>
        ) : uiProducts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-left">Chưa có sản phẩm.</p>
        ) : (
          <ProductSlider products={uiProducts} />
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">
            Combo dịch vụ <span className="text-primary">nổi bật</span>
          </h2>
        </div>
        {/* Slider combo cards */}
        {loadingCombos ? (
          <p className="text-sm text-muted-foreground text-left">Đang tải combo...</p>
        ) : combos.length === 0 ? (
          <p className="text-sm text-muted-foreground text-left">Chưa có combo.</p>
        ) : (
          <ComboSlider items={combos} />
        )}
      </div>
      {/* Marquee */}
      <div className="full-bleed bg-color-green-20 ">
        <div className="marquee py-3">
          <div className="marquee__inner text-[32px] md:text-[48px] lg:text-[70px] font-bold overflow-x-hidden">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-black">ƯU ĐÃI</span>
                <p className="text-color-yellow">PROMOTION</p>
                <BadgePercent className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] lg:w-[70px] lg:h-[70px]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


