import { useCallback, useEffect, useState } from 'react'

import { addToCart, deleteCart, getCart } from './action'
import type { cartRequest, cartResponse, deleteCartRequest, items } from './type'

export function useCart() {
  const [loadingAddToCart, setLoadingAddToCart] = useState(false)
  const [addToCartError, setAddToCartError] = useState<string | null>(null)

  const [loadingDeleteCart, setLoadingDeleteCart] = useState(false)
  const [deleteCartError, setDeleteCartError] = useState<string | null>(null)

  const [loadingCart, setLoadingCart] = useState(false)
  const [cartItems, setCartItems] = useState<items[]>([])
  const [cartTotalQuantity, setCartTotalQuantity] = useState(0)

  const fetchCart = useCallback(async () => {
    const token = typeof window !== 'undefined' ? window.localStorage.getItem('token') : null

    if (!token) {
      setCartItems([])
      setCartTotalQuantity(0)
      return
    }

    setLoadingCart(true)
    try {
      const res = await getCart()
      setCartItems(res.items ?? [])
      setCartTotalQuantity(res.totalQuantity ?? 0)
    } catch {
      setCartItems([])
      setCartTotalQuantity(0)
    } finally {
      setLoadingCart(false)
    }
  }, [])

  useEffect(() => {
    void fetchCart()
    window.addEventListener('cart:changed', fetchCart)
    window.addEventListener('auth:changed', fetchCart)

    return () => {
      window.removeEventListener('cart:changed', fetchCart)
      window.removeEventListener('auth:changed', fetchCart)
    }
  }, [fetchCart])

  const onAddToCart = useCallback(async (payload: cartRequest): Promise<cartResponse> => {
    setLoadingAddToCart(true)
    setAddToCartError(null)

    try {
      const res = await addToCart(payload)
      return res
    } catch (error) {
      const msg =
        (error as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        (error as { message?: string })?.message ??
        'Không thể thêm vào giỏ hàng'
      setAddToCartError(msg)
      throw error
    } finally {
      setLoadingAddToCart(false)
    }
  }, [])

  const onDeleteCart = useCallback(
    async (payload: deleteCartRequest): Promise<cartResponse> => {
      setLoadingDeleteCart(true)
      setDeleteCartError(null)

      try {
        const res = await deleteCart(payload)
        // Làm mới giỏ hàng qua listener cart:changed
        window.dispatchEvent(new Event('cart:changed'))
        return res
      } catch (error) {
        const msg =
          (error as { response?: { data?: { message?: string } } })?.response?.data?.message ??
          (error as { message?: string })?.message ??
          'Không thể xóa khỏi giỏ hàng'
        setDeleteCartError(msg)
        throw error
      } finally {
        setLoadingDeleteCart(false)
      }
    },
    []
  )

  return {
    onAddToCart,
    loadingAddToCart,
    addToCartError,
    onDeleteCart,
    loadingDeleteCart,
    deleteCartError,
    loadingCart,
    cartItems,
    cartTotalQuantity,
  }
}

