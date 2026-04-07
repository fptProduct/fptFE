import type { FilterState } from './ProductGrid'

type SidebarProps = {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onClearFilters: () => void
}

const categories = [
  { id: 'product', label: 'Sản phẩm lẻ' },
  { id: 'combo', label: 'Combo dịch vụ' },
]

export function Sidebar({ filters, onFiltersChange, onClearFilters }: SidebarProps) {
  const setPrice = (key: 'min' | 'max', value: number) => {
    const min = key === 'min' ? value : filters.priceRange[0]
    const max = key === 'max' ? value : filters.priceRange[1]
    onFiltersChange({ ...filters, priceRange: [Math.min(min, max), Math.max(min, max)] })
  }

  return (
    <div className="rounded-xl border border-[#c9a227]/30 bg-[#fffaf1]/90 p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[#3d2317]">Bộ lọc</h3>
        <button
          type="button"
          onClick={onClearFilters}
          className="text-xs text-[#8b2500] underline-offset-4 hover:underline"
        >
          Xóa lọc
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#6b5344]">Loại hiển thị</p>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex cursor-pointer items-center gap-2 text-sm text-[#4a3728]">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat.id)}
                  onChange={(e) => {
                    const checked = e.target.checked
                    const next = checked
                      ? [...filters.categories, cat.id]
                      : filters.categories.filter((x) => x !== cat.id)
                    onFiltersChange({ ...filters, categories: next })
                  }}
                />
                {cat.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#6b5344]">Khoảng giá</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min={0}
              value={filters.priceRange[0]}
              onChange={(e) => setPrice('min', Number(e.target.value || 0))}
              className="rounded border border-[#c9a227]/35 bg-white/80 px-2 py-1.5 text-sm"
            />
            <input
              type="number"
              min={0}
              value={filters.priceRange[1]}
              onChange={(e) => setPrice('max', Number(e.target.value || 0))}
              className="rounded border border-[#c9a227]/35 bg-white/80 px-2 py-1.5 text-sm"
            />
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between text-sm text-[#4a3728]">
          Chỉ hiển thị combo
          <input
            type="checkbox"
            checked={filters.comboOnly}
            onChange={(e) => onFiltersChange({ ...filters, comboOnly: e.target.checked })}
          />
        </label>
      </div>
    </div>
  )
}
