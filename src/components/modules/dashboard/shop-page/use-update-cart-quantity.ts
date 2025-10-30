import { useEffect, useMemo } from "react";
import { debounce } from "lodash";

import useHandleError from "@/hooks/use-handle-error";
import { CartActions } from "@/services/cart/actions";
import type {
  CartItem,
  UpdateQuantityRequest,
  UpdateQuantityResponse,
} from "@/services/cart/types";

export const useUpdateCartQuantity = (
  setItems: React.Dispatch<React.SetStateAction<CartItem[]>>,
) => {
  const handleError = useHandleError();

  const updateQuantityApi = async (id: string, quantity: number) => {
    try {
      const payload: UpdateQuantityRequest = { id, quantity };
      const res: UpdateQuantityResponse =
        await CartActions.UpdateQuantity(payload);
      setItems(res.payload?.products ?? []);
    } catch (err: any) {
      handleError(err);
    }
  };

  const debounced = useMemo(() => debounce(updateQuantityApi, 400), []);

  const optimisticUpdate = (id: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) => (item._id === id ? { ...item, quantity } : item)),
    );
  };

  const updateQuantity = (id: string, quantity: number) => {
    optimisticUpdate(id, quantity);
    debounced(id, quantity);
  };

  useEffect(() => () => debounced.cancel(), [debounced]);

  return { updateQuantity };
};
