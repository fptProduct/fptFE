import React from 'react'
import { Link } from 'react-router-dom'

type CardItemProps = {
  id: string
  name: string
  description: string
  price: number
  image: string
}

const CardItem: React.FC<CardItemProps> = ({ id, name, description, price, image }) => {
  return (
    <Link
      to={`/product/${id}`}
      className="group rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow flex flex-col text-left overflow-hidden"
    >
      <div className="w-full h-40 md:h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <h3 className="font-semibold text-primary line-clamp-1">{name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-3">{description}</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-semibold text-[#8b2500]">
            {price.toLocaleString('vi-VN')} ₫
          </span>
          <span className="text-xs text-muted-foreground group-hover:text-primary">
            Xem chi tiết →
          </span>
        </div>
      </div>
    </Link>
  )
}

export default CardItem