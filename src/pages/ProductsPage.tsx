import { useEffect, useMemo, useState } from 'react'

import { MobileFilterDrawer } from '../Components/Product/MobileFilterDrawer'
import { ProductGrid, type Category, type FilterState } from '../Components/Product/ProductGrid'
import { Sidebar } from '../Components/Product/Sidebar'
import type { ProductCardItem } from '../Components/Product/ProductCard'
import { getProducts } from '../services/product/action'
import type { product } from '../services/product/type'
import { getCombos } from '../services/combo/action'
import type { combo } from '../services/combo/type'
import { RouteNames } from '../services/app/route-names'
import { useCart } from '../services/cart/hook'

function resolveImageUrl(raw: unknown) {
  if (typeof raw !== 'string') return ''
  const url = raw.trim()
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url
  const env = import.meta.env as unknown as Record<string, string | undefined>
  const apiOrigin = env.VITE_API_URL ?? env.REACT_PUBLIC_API_URL
  if (apiOrigin && url.startsWith('/')) return `${apiOrigin}${url}`
  return url
}

const DEFAULT_FILTERS: FilterState = {
  categories: [],
  priceRange: [0, 10000000],
  inStockOnly: false,
  comboOnly: false,
}

const categoryTabs: Array<{ value: Category; label: string }> = [
  { value: 'all', label: 'Tất cả' },
  { value: 'products', label: 'Sản phẩm' },
  { value: 'combos', label: 'Combo' },
]

export default function ProductsPage() {
  const { addToCartWithToast } = useCart()
  const [products, setProducts] = useState<product[]>([])
  const [combos, setCombos] = useState<combo[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [openMobileFilter, setOpenMobileFilter] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        const [pRes, cRes] = await Promise.all([getProducts(), getCombos()])
        if (cancelled) return
        setProducts(pRes.data ?? [])
        setCombos(cRes.data ?? [])
      } catch {
        if (cancelled) return
        setProducts([])
        setCombos([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const allItems = useMemo<ProductCardItem[]>(() => {
    const productItems = products.map((p, idx) => {
      const id = String(p._id ?? idx)
      return {
        id,
        name: p.name,
        description: p.description || 'Dịch vụ mâm cúng truyền thống',
        price: p.price,
        image: resolveImageUrl(Array.isArray(p.images) ? p.images[0] : ''),
        type: 'product' as const,
        badge: undefined,
        href: RouteNames.ProductDetail.replace(':id', id),
      }
    })

    const comboItems = combos.map((c, idx) => {
      const id = String(c.id ?? idx)
      return {
        id,
        name: c.name,
        description: `Combo ${c.type.toLowerCase()} gồm ${c.product?.length ?? 0} lễ vật`,
        price: c.price,
        image: resolveImageUrl(c.image),
        type: 'combo' as const,
        badge: c.type,
        meta: `${c.product?.length ?? 0} lễ vật`,
        href: RouteNames.ComboDetail.replace(':id', id),
      }
    })

    return [...productItems, ...comboItems]
  }, [products, combos])

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const hit = item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
        if (!hit) return false
      }

      if (activeCategory === 'products' && item.type !== 'product') return false
      if (activeCategory === 'combos' && item.type !== 'combo') return false

      if (filters.categories.length > 0 && !filters.categories.includes(item.type)) return false

      if (filters.comboOnly && item.type !== 'combo') return false

      if (item.price < filters.priceRange[0] || item.price > filters.priceRange[1]) return false

      return true
    })
  }, [allItems, searchQuery, activeCategory, filters])

  const productItems = useMemo(
    () => filteredItems.filter((item) => item.type === 'product'),
    [filteredItems],
  )

  const comboItems = useMemo(
    () => filteredItems.filter((item) => item.type === 'combo'),
    [filteredItems],
  )

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6">
      <div className="mb-6 space-y-3 rounded-2xl border border-[#c9a227]/30 bg-[#fffaf1]/95 p-3 shadow-[0_12px_30px_-22px_rgba(0,0,0,0.5)] md:p-4">
        <div className="rounded-xl border border-[#e5d2b2]/60 bg-white/75 p-2">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên sản phẩm hoặc combo..."
            className="w-full rounded-md border border-[#c9a227]/30 bg-white px-3 py-2.5 text-sm outline-none ring-[#8b2500]/25 placeholder:text-[#9a8870] focus:ring"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e5d2b2]/55 bg-gradient-to-r from-[#fff9ef] to-[#fff4e1] p-2">
          <div className="flex flex-wrap gap-2">
            {categoryTabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveCategory(tab.value)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  activeCategory === tab.value
                    ? 'border-[#8b2500] bg-[#8b2500] text-[#fff8e7] shadow-sm'
                    : 'border-[#d6bf98] bg-white/90 text-[#5c1a1a] hover:bg-[#fff0d8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-[#d6bf98] bg-white/70 px-3 py-1 text-xs text-[#6b5344] md:inline-flex">
              {filteredItems.length} kết quả
            </span>
            <div className="lg:hidden">
              <MobileFilterDrawer
                filters={filters}
                onFiltersChange={setFilters}
                onClearFilters={() => setFilters(DEFAULT_FILTERS)}
                open={openMobileFilter}
                onOpenChange={setOpenMobileFilter}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <div className="hidden lg:block">
          <Sidebar
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={() => setFilters(DEFAULT_FILTERS)}
          />
        </div>

        <div>
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="h-72 animate-pulse rounded-xl bg-[#f2e7d8]" />
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              {productItems.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#3d2317]">
                    Product <span className="text-[#8b2500]">({productItems.length})</span>
                  </h3>
                  <ProductGrid items={productItems} onAddToCart={addToCartWithToast} />
                </div>
              ) : null}

              {comboItems.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-[#3d2317]">
                    Combo <span className="text-[#8b2500]">({comboItems.length})</span>
                  </h3>
                  <ProductGrid items={comboItems} onAddToCart={addToCartWithToast} />
                </div>
              ) : null}

              {productItems.length === 0 && comboItems.length === 0 ? (
                <ProductGrid items={[]} onAddToCart={addToCartWithToast} />
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}