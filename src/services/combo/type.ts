export type product = {
  id?: string
  name: string
}

export type combo = {
  id?: string
  name: string
  type: string
  image: string
  price: number
  product: product[]
}

// Combo list
export type comboResponse = {
  total: number
  data: combo[]
}

// Combo detail
export type comboDetailRequest = {
  id: string
}

export type comboDetailResponse = {
  data: combo
}
