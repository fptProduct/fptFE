import { useCallback } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { CartActions } from "@/services/cart/actions";
import type { CartItem, DeleteCartResponse } from "@/services/cart/types";

export const useDeleteCart = (
  setItems: React.Dispatch<React.SetStateAction<CartItem[]>>,
) => {
  const handleError = useHandleError();
  const deleteCart = useCallback(
    async (id: string) => {
      setItems((prev) => prev.filter((it) => it._id !== id));
      try {
        const res: DeleteCartResponse = await CartActions.DeleteCart(id);
        setItems(res.payload?.products || []);
      } catch (err: any) {
        handleError(err);
      }
    },
    [setItems],
  );

  return { deleteCart };
};
