import { Link } from 'react-router-dom'

import type { combo } from '../../services/combo/type'
import defaultComboImg from '../../assets/mam-co-img.png'

type CardItemComboProps = {
  item: combo
}

function resolveComboImage(item: combo): string {
  const raw = (item as unknown as { image?: unknown }).image
  if (typeof raw === 'string' && raw.trim()) return raw.trim()
  return defaultComboImg
}

function CardItemCombo({ item }: CardItemComboProps) {
  const href = item.id ? `/combo/${item.id}` : undefined
  const imageUrl = resolveComboImage(item)

  const content = (
    <div className="group relative overflow-hidden rounded-2xl border border-[#c9a227]/35 bg-[#fffaf1]/90 shadow-[0_10px_28px_-20px_rgba(0,0,0,0.65)] transition hover:shadow-[0_18px_42px_-26px_rgba(0,0,0,0.75)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-[#2a1a14]">
        <img
          src={imageUrl}
          alt={item.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = defaultComboImg
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b110d]/70 via-[#1b110d]/15 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          {/* <span className="inline-flex items-center rounded-full border border-[#c9a227]/50 bg-[#2a1a14]/75 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#f5e6c8]">
            COMBO
          </span> */}
          <span className="inline-flex items-center rounded-full border border-[#c9a227]/50 bg-[#2a1a14]/75 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#f5e6c8]">
            {item.type}
          </span>
        </div>

      </div>
      <div className="p-4">
        <h3 className="line-clamp-2 text-base font-semibold text-[#3d2317] group-hover:text-[#8b2500] transition-colors">
          {item.name}
        </h3>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-[#6b5344]">Số lễ vật</p>
            <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-[#c9a227]/30 bg-white/60 px-2.5 py-1">
              <span className="text-xs font-semibold text-[#3d2317]">{item.product?.length ?? 0}</span>
              <span className="text-[11px] text-[#6b5344]">món</span>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs text-[#6b5344]">Giá combo</p>
            <p className="mt-1 text-base font-semibold text-[#8b2500]">
              {item.price.toLocaleString('vi-VN')} ₫
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end">
          {/* <span className="text-xs text-[#6b5344]">
            {href ? 'Xem chi tiết' : 'Xem chi tiết'}
          </span> */}
          <span className="text-xs text-muted-foreground group-hover:text-primary">
            {href ? 'Xem chi tiết →' : 'Xem chi tiết'}
          </span>
        </div>
      </div>
    </div>
  )

  if (!href) return content

  return (
    <Link to={href} className="block">
      {content}
    </Link>
  )
}

export default CardItemCombo

