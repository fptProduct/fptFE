export type product = {
  _id?: string
  type: string
  name: string
  description: string
  descriptionItems: string
  price: number
  images: string[]
  categoryFoodId: categoryFoodId 
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type categoryFoodId = {
  _id: string
  label: string
  slug: string
}

// product list
export type productResponse = {
  data: product[]
  total: number
}

// product detail

export type productDetailRequest = {
  id: string
}

export type productDetailResponse = {
  data: product
}