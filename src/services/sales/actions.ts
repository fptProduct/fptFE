import axios from "@/lib/axios";

import { SaleEndPoints } from "./constants";
import {
  BlockSaleAccountRequest,
  BLockSaleAccountResponse,
  CreateSaleAccountRequest,
  CreateSaleAccountResponse,
  GetSaleAccountRequest,
  GetSaleAccountResponse,
  GetSaleCommissionRequest,
  GetSaleCommissionResponse,
  GetSaleDetailResponse,
} from "./types";

export const SalesActions = {
  CreateSaleAccount: async (data: CreateSaleAccountRequest) => {
    const res = await axios.post<CreateSaleAccountResponse>(
      SaleEndPoints.CreateSaleAccount,
      data,
    );
    return res.data;
  },

  GetSaleAccount: async (data?: GetSaleAccountRequest) => {
    const res = await axios.get<GetSaleAccountResponse>(
      SaleEndPoints.GetSaleAccount,
      {
        params: data,
      },
    );
    return res.data;
  },

  BlockSaleAccount: async (data: BlockSaleAccountRequest) => {
    const res = await axios.put<BLockSaleAccountResponse>(
      SaleEndPoints.BlockSaleAccount,
      data,
    );
    return res.data;
  },

  GetSaleDetail: async (id: string) => {
    const res = await axios.get<GetSaleDetailResponse>(
      SaleEndPoints.GetSaleDetail.replace(":id", id),
    );
    return res.data;
  },

  GetSaleCommission: async (data: GetSaleCommissionRequest) => {
    const res = await axios.get<GetSaleCommissionResponse>(
      SaleEndPoints.GetSaleCommission,
      {
        params: data,
      },
    );
    return res.data;
  },
};
