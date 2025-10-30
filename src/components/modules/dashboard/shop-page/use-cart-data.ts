import { useCallback, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { CartActions } from "@/services/cart/actions";
import type { CartItem, CartResponse } from "@/services/cart/types";

export const useCartData = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const handleError = useHandleError();

  const getCart = useCallback(async () => {
    try {
      const res: CartResponse = await CartActions.GetCart();
      setItems(res.payload?.products || []);
    } catch (err: any) {
      handleError(err);
    }
  }, []);

  return { items, setItems, getCart } as const;
};
