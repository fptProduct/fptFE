import { PackageSearch } from 'lucide-react'

import { ProductCard, type ProductCardItem } from './ProductCard'

export type Category = 'all' | 'products' | 'combos'

export type FilterState = {
  categories: string[]
  priceRange: [number, number]
  inStockOnly: boolean
  comboOnly: boolean
}

type ProductGridProps = {
  items: ProductCardItem[]
  onAddToCart: (itemId: string, quantity: number) => Promise<boolean>
}

export function ProductGrid({ items, onAddToCart }: ProductGridProps) {
  return (
    <div>
      {items.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ProductCard key={`${item.type}-${item.id}`} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#c9a227]/25 bg-[#fffaf1]/70 py-14 text-center">
          <div className="mb-4 rounded-full bg-[#f7ecdc] p-4">
            <PackageSearch className="h-8 w-8 text-[#8b2500]" />
          </div>
          <h3 className="text-lg font-semibold text-[#3d2317]">Không tìm thấy kết quả phù hợp</h3>
          <p className="mt-1 max-w-sm text-sm text-[#6b5344]">Bạn thử đổi bộ lọc hoặc từ khóa tìm kiếm nhé.</p>
        </div>
      )}
    </div>
  )
}
