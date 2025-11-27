import {
  CommissionType,
  PVCProductItem,
  TransactionItem,
  TransactionListRequest,
  TransactionStatus,
  TransactionType,
} from "../transaction/types";

export type CreateSaleAccountRequest = {
  email: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  address?: string;
  additionalAddress?: string;
  country?: string;
  city?: string;
  postalCode?: string;
};

export type PayloadSaleAccount = {
  _id: string;
  email: string;
  userId: string;
  firstName: string;
  lastName: string;
  companyName: string;
  address: string;
  additionalAddress: string;
  country: string;
  city: string;
  postalCode: string;
  createdAt: string;
  membershipUserCount: number;
  trialUserCount: number;
  pvcCount: number;
  commission: number;
  pendingCommission: number;
};

export type CreateSaleAccountResponse = {
  status: number;
  message: string;
  payload: {
    team: string;
    impersonationToken: string;
  };
};

// get sale account
export type GetSaleAccountRequest = {
  page: number;
  limit: number;
  q: string;
  startAt?: string;
  endAt?: string;
  sortBy: string;
  orderBy: "asc" | "desc";
};

export type GetSaleAccountResponse = {
  status: number;
  message: string;
  payload: {
    data: PayloadSaleAccount[];
    total: number;
  };
};

// block sale account
export type BlockSaleAccountRequest = {
  saleIds: string[];
};
export type BLockSaleAccountResponse = {
  status: number;
  message: string;
};

// get sale detail
export type GetSaleDetailResponse = {
  status: number;
  message: string;
  payload: {
    _id: string;
    email: string;
    userId: string;
    userType: string;
    firstName: string;
    lastName: string;
    impersonationToken: string;
    team: string;
  };
};

// get sale commission
export type SaleCommissionItem = {
  _id: string;
  orderId: string;
  type: TransactionType;
  commissionType: CommissionType;
  transactionParent: TransactionItem;
  user: {
    _id: string;
    email: string;
    userId: string;
    firstName: string;
    lastName: string;
  };
  status: TransactionStatus;
  originalAmount: number;
  amount: number;
  pvcProducts: PVCProductItem[];
  createdAt: string;
};
export type GetSaleCommissionRequest = TransactionListRequest;

export type GetSaleCommissionResponse = {
  status: number;
  message: string;
  payload: {
    data: SaleCommissionItem[];
    total: number;
    totalAmount: number;
  };
};
