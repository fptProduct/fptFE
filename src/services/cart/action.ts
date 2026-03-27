import { api } from '../../lib/axios'
import { CartEndPoints } from './constant'
import type {cartRequest, cartResponse, deleteCartRequest } from './type'

export async function getCart() {
  const res = await api.get<cartResponse>(
    CartEndPoints.getCart
  )

  return res.data
}

export async function addToCart(data: cartRequest) {
  const res = await api.post<cartResponse>(
    CartEndPoints.AddToCart,
    data
  )

  return res.data
}

export async function deleteCart(data: deleteCartRequest) {
  const res = await api.delete<cartResponse>(CartEndPoints.deleteCart, { data })

  return res.data
}

