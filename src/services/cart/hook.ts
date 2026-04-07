import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'

import { addToCart, deleteCart, getCart, updateCart } from './action'
import type { cartRequest, cartResponse, deleteCartRequest, items, updateCartRequest } from './type'

export function useCart() {
  const [loadingAddToCart, setLoadingAddToCart] = useState(false)
  const [addToCartError, setAddToCartError] = useState<string | null>(null)

  const [loadingDeleteCart, setLoadingDeleteCart] = useState(false)
  const [deleteCartError, setDeleteCartError] = useState<string | null>(null)
  const [loadingUpdateCart, setLoadingUpdateCart] = useState(false)
  const [updateCartError, setUpdateCartError] = useState<string | null>(null)

  const [loadingCart, setLoadingCart] = useState(false)
  const [cartItems, setCartItems] = useState<items[]>([])
  const [totalItems, setTotalItems] = useState(0)
  const [cartTotalQuantity, setCartTotalQuantity] = useState(0)

  const fetchCart = useCallback(async () => {
    const token = typeof window !== 'undefined' ? window.localStorage.getItem('token') : null

    if (!token) {
      setCartItems([])
      setTotalItems(0)
      setCartTotalQuantity(0)
      return
    }

    setLoadingCart(true)
    try {
      const res = await getCart()
      const nextItems = res.items ?? []
      setCartItems(nextItems)
      setTotalItems(nextItems.length)
      setCartTotalQuantity(res.totalQuantity ?? 0)
    } catch {
      setCartItems([])
      setTotalItems(0)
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

  /** Thêm SP/combo vào giỏ: toast + làm mới giỏ; trả về true nếu thành công. */
  const addToCartWithToast = useCallback(
    async (itemId: string, quantity: number): Promise<boolean> => {
      const id = itemId.trim()
      if (!id) {
        toast.error('Không tìm thấy mã để thêm vào giỏ hàng.')
        return false
      }
      try {
        await onAddToCart({ itemId: id, quantity })
        toast.success('Đã thêm vào giỏ hàng')
        window.dispatchEvent(new Event('cart:changed'))
        return true
      } catch (error) {
        const msg =
          (error as { response?: { data?: { message?: string } } })?.response?.data?.message ??
          'Thêm vào giỏ hàng thất bại'
        toast.error(String(msg))
        return false
      }
    },
    [onAddToCart],
  )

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

  const onUpdateCart = useCallback(
    async (payload: updateCartRequest): Promise<cartResponse> => {
      setLoadingUpdateCart(true)
      setUpdateCartError(null)

      try {
        const res = await updateCart(payload)
        window.dispatchEvent(new Event('cart:changed'))
        return res
      } catch (error) {
        const msg =
          (error as { response?: { data?: { message?: string } } })?.response?.data?.message ??
          (error as { message?: string })?.message ??
          'Không thể cập nhật giỏ hàng'
        setUpdateCartError(msg)
        throw error
      } finally {
        setLoadingUpdateCart(false)
      }
    },
    [],
  )

  return {
    onAddToCart,
    addToCartWithToast,
    loadingAddToCart,
    addToCartError,
    onDeleteCart,
    loadingDeleteCart,
    deleteCartError,
    onUpdateCart,
    loadingUpdateCart,
    updateCartError,
    loadingCart,
    cartItems,
    totalItems,
    cartTotalQuantity,
  }
}

