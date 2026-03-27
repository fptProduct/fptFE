export type product = {
  _id?: string
  id?: number | string
  name: string
  description: string
  descriptionItems: string[]
  price: number
  images: string[]
  ceremonyTypes: string[]
  packageTypes: string
  isActive: boolean
  createdAt: string
  updatedAt: string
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