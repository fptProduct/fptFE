import { SlidersHorizontal, X } from 'lucide-react'

import type { FilterState } from './ProductGrid'
import { Sidebar } from './Sidebar'

type MobileFilterDrawerProps = {
  filters: FilterState
  onFiltersChange: (filters: FilterState) => void
  onClearFilters: () => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileFilterDrawer({
  filters,
  onFiltersChange,
  onClearFilters,
  open,
  onOpenChange,
}: MobileFilterDrawerProps) {
  const activeFilterCount =
    filters.categories.length +
    (filters.comboOnly ? 1 : 0) +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000000 ? 1 : 0)

  return (
    <>
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="inline-flex items-center gap-2 rounded-md border border-[#c9a227]/40 bg-[#fffaf1] px-3 py-2 text-sm text-[#5c1a1a]"
      >
        <SlidersHorizontal className="h-4 w-4" />
        Bộ lọc
        {activeFilterCount > 0 ? (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8b2500] px-1 text-[11px] text-[#fff8e7]">
            {activeFilterCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="fixed inset-0 z-[90] bg-black/40 lg:hidden" onClick={() => onOpenChange(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[82vh] overflow-auto rounded-t-2xl bg-[#fffdf8] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-base font-semibold text-[#3d2317]">Lọc sản phẩm</p>
              <button type="button" onClick={() => onOpenChange(false)} className="rounded p-1 hover:bg-black/5">
                <X className="h-4 w-4" />
              </button>
            </div>
            <Sidebar filters={filters} onFiltersChange={onFiltersChange} onClearFilters={onClearFilters} />
          </div>
        </div>
      ) : null}
    </>
  )
}
