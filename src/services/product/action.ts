import { api } from '../../lib/axios'
import { ProductsEndPoints } from './constant'
import type { product, productDetailResponse, productResponse } from './type'

export async function getProducts(params?: Record<string, string | number | boolean | undefined>) {
  const res = await api.get<productResponse>(ProductsEndPoints.GetProducts, { params })
  return res.data
}

export async function getProductDetail(id: string) {
  const res = await api.get<productDetailResponse | product>(ProductsEndPoints.GetProductsDetail(id))
  // Hỗ trợ cả 2 dạng response: { data: product } hoặc product trực tiếp
  return (res.data as productDetailResponse).data ?? (res.data as product)
}

