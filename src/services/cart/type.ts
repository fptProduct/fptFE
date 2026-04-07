export type cartRequest = {
  itemId: string
  quantity: number
}

export type items = {
  id: string
  type: string
  itemId: string
  quantity: number
  unitPrice: number
  lineTotal: number
  name: string
  image?: string
} 

export type cartResponse = {
  id: string
  userId: string
  items: items[]
  totalItems: number
  totalPrice: number
  totalQuantity: number
  updatedAt: string
}

export type deleteCartRequest = {
  itemId: string
}

export type updateCartRequest = {
  itemId: string
  quantity: number
}