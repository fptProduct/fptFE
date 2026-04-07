import { useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ShoppingCart } from 'lucide-react'

import Quantity from '../Common/Quantity'
import defaultImg from '../../assets/mam-co-img.png'

export type ProductCardItem = {
  id: string
  name: string
  description: string
  price: number
  image?: string
  type: 'product' | 'combo'
  badge?: string
  meta?: string
  href: string
}

type ProductCardProps = {
  item: ProductCardItem
  onAddToCart: (itemId: string, quantity: number) => Promise<boolean>
}

export function ProductCard({ item, onAddToCart }: ProductCardProps) {
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const isCombo = item.type === 'combo'

  const handleAddToCart = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setAdding(true)
    try {
      await onAddToCart(item.id, qty)
    } finally {
      setAdding(false)
    }
  }

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 ${
        isCombo
          ? 'border-[#c9a227]/40 bg-gradient-to-b from-[#fffbf4] to-[#fff3e6] shadow-[0_8px_28px_-14px_rgba(139,37,0,0.32)] hover:-translate-y-px hover:shadow-[0_12px_36px_-12px_rgba(139,37,0,0.28)]'
          : 'border-[#e5d5c4]/90 bg-white shadow-[0_6px_24px_-12px_rgba(45,28,18,0.12)] hover:-translate-y-px hover:border-[#c9a227]/35 hover:shadow-[0_10px_32px_-10px_rgba(45,28,18,0.16)]'
      }`}
    >
      <Link
        to={item.href}
        className="block min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a227]/50 focus-visible:ring-offset-1"
      >
        <div className="relative aspect-[5/3] max-h-[148px] w-full overflow-hidden bg-[#2a1a14]">
          <img
            src={item.image || defaultImg}
            alt={item.name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = defaultImg
            }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          <div className="absolute left-2 top-2 flex max-w-[calc(100%-1rem)] flex-wrap items-center gap-1">
            <span className="max-w-[5.5rem] truncate rounded-full bg-black/58 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#fff8e7] sm:max-w-none">
              {isCombo ? 'Combo' : 'Sản phẩm'}
            </span>
            {item.badge ? (
              <span className="max-w-[8.5rem] truncate rounded-full bg-[#8b2500]/90 px-2 py-0.5 text-[9px] font-medium text-[#fff8e7]">
                {item.badge}
              </span>
            ) : null}
          </div>
        </div>

        <div className="px-3 pb-0.5 pt-2.5 text-left">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#3d2317] transition-colors group-hover:text-[#8b2500]">
            {item.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-xs leading-tight text-[#6b5344]">{item.description}</p>
        </div>
      </Link>

      <div className="mt-auto flex flex-col gap-2 border-t border-[#c9a227]/10 px-3 pb-3 pt-2">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 truncate text-[15px] font-bold tabular-nums text-[#8b2500]">
            {item.price.toLocaleString('vi-VN')}{' '}
            <span className="text-xs font-semibold text-[#8b2500]/85">₫</span>
          </p>
          <Link
            to={item.href}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-md py-0.5 text-[11px] font-medium text-[#8b2500] hover:bg-[#8b2500]/5 hover:underline hover:underline-offset-2"
          >
            {item.meta ?? 'Chi tiết'}
            <ArrowUpRight className="h-3 w-3 opacity-85" aria-hidden />
          </Link>
        </div>

        <div className="flex items-stretch gap-2">
          <div className="flex shrink-0 items-center" title="Số lượng">
            <span className="sr-only">Số lượng</span>
            <Quantity value={qty} onChange={setQty} min={1} max={999} />
          </div>
          <button
            type="button"
            disabled={adding}
            onClick={handleAddToCart}
            className="inline-flex min-h-9 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#8b2500] px-2 py-2 text-xs font-semibold text-[#fff8e7] shadow-sm transition hover:bg-[#6d1d00] disabled:cursor-not-allowed disabled:opacity-65 sm:text-[13px]"
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden />
            <span className="truncate">{adding ? 'Đang thêm...' : 'Thêm vào giỏ'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
