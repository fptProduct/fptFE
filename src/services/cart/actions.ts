import axios from "@/lib/axios";

import { CartEndPoints } from "./constants";
import type {
  CartRequest,
  CartResponse,
  DeleteCartResponse,
  UpdateQuantityRequest,
  UpdateQuantityResponse,
} from "./types";

export const CartActions = {
  // Add to cart
  AddCart: async (data: CartRequest): Promise<CartResponse> => {
    const res = await axios.post<CartResponse>(CartEndPoints.AddCart, data);
    return res.data;
  },

  // Get cart
  GetCart: async (): Promise<CartResponse> => {
    const res = await axios.get<CartResponse>(CartEndPoints.GetCart);
    return res.data;
  },

  // Update quantity
  UpdateQuantity: async (
    data: UpdateQuantityRequest,
  ): Promise<UpdateQuantityResponse> => {
    const res = await axios.put<UpdateQuantityResponse>(
      CartEndPoints.UpdateQuantity,
      data,
    );
    return res.data;
  },

  // Delete item from cart
  DeleteCart: async (id: string): Promise<DeleteCartResponse> => {
    const res = await axios.delete<DeleteCartResponse>(
      `${CartEndPoints.DeleteCart}/${id}`,
    );
    return res.data;
  },
};
