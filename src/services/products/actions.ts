import axios from "@/lib/axios";

import { ProductsEndPoints } from "./constants";
import { ProductsDetailResponse, ProductsResponse } from "./types";

export const ProductsActions = {
  // get products
  getProducts: async (): Promise<ProductsResponse> => {
    const response = await axios.get<ProductsResponse>(
      ProductsEndPoints.GetProducts,
    );
    return response.data;
  },
  // get product detail
  getProductsDetail: async (id: string): Promise<ProductsDetailResponse> => {
    const response = await axios.get<ProductsDetailResponse>(
      ProductsEndPoints.GetProductsDetail.replace(":id", id),
    );
    return response.data;
  },
};
