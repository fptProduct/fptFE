import axios from "@/lib/axios";

import { TransactionEndPoints } from "./constants";
import type {
  TransactionDetailResponse,
  TransactionListRequest,
  TransactionListResponse,
  TransactionRequest,
  TransactionResponse,
} from "./types";

export const TransactionActions = {
  CheckoutTransactions: async (
    data: TransactionRequest,
  ): Promise<TransactionResponse> => {
    const response = await axios.post<TransactionResponse>(
      TransactionEndPoints.CheckoutTransactions,
      data,
    );
    return response.data;
  },

  GetTransactionDetail: async (
    id: string,
  ): Promise<TransactionDetailResponse> => {
    const response = await axios.get<TransactionDetailResponse>(
      `${TransactionEndPoints.GetTransactionDetail}/${id}`,
    );
    return response.data;
  },

  GetTransactionList: async (data: TransactionListRequest) => {
    const res = await axios.get<TransactionListResponse>(
      TransactionEndPoints.GetTransactionList,
      {
        params: data,
      },
    );
    return res.data;
  },
};
