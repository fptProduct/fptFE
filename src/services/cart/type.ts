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
} 

export type cartResponse = {
  id: string
  userId: string
  items: items[]
  totalPrice: number
  totalQuantity: number
  updatedAt: string
}

export type deleteCartRequest = {
  itemId: string
}