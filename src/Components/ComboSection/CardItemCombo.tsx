import { Link } from 'react-router-dom'

import type { combo } from '../../services/combo/type'

type CardItemComboProps = {
  item: combo
}

function CardItemCombo({ item }: CardItemComboProps) {
  const href = item.id ? `/combo/${item.id}` : undefined

  const content = (
    <div className="group rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow flex flex-col text-left overflow-hidden">
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs font-semibold">
              {item.type}
            </span>
            <span className="text-xs text-muted-foreground">
              {item.product?.length ?? 0} lễ vật
            </span>
          </div>

          <h3 className="font-semibold group-hover:text-primary line-clamp-2">{item.name}</h3>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-primary">
            {item.price.toLocaleString('vi-VN')} ₫
          </span>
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

