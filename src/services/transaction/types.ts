// Transaction
export type ReceiveAddress = {
  firstName: string;
  lastName: string;
  companyName: string;
  additionalAddress: string;
  address: string;
  country: string;
  city: string;
  postalCode: string;
};

export type PvcProducts = {
  _id: string;
  glowave: string;
  product: string;
  title: string;
  subTitle: string;
  quantity: number;
  unitPrice: number;
};

export type Transaction = {
  _id: string;
  orderId: string;
  type: string;
  user: string;
  pvcProducts: PvcProducts[];
  status: string;
  paymentMethod: string;
  receiveAddress: ReceiveAddress;
  originalAmount: number;
  amount: number;
  createdAt: string;
};

export type TransactionRequest = {
  userAddressId: string;
};

export type TransactionResponse = {
  status: number;
  message: string;
  payload: {
    transaction: Transaction;
    client_secret: string;
  };
};
// Transaction detail
export type Glowave = {
  _id: string;
  name: string;
};
export type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
};
export type PvcProductsDetail = {
  _id: string;
  glowave: Glowave;
  product: Product;
  title: string;
  subTitle: string;
  quantity: number;
  unitPrice: number;
  frontCard: string;
  backCard: string;
};

export type TransactionDetail = {
  _id: string;
  orderId: string;
  type: string;
  user: string;
  pvcProducts: PvcProductsDetail[];
  status: string;
  paymentMethod: string;
  receiveAddress: ReceiveAddress;
  originalAmount: number;
  amount: number;
  createdAt: string;
};
export type TransactionDetailResponse = {
  status: number;
  message: string;
  payload: TransactionDetail;
};

export type TransactionType =
  | "SUBSCRIPTION"
  | "PVC_CARD"
  | "COMMISSION"
  | "WITHDRAW"
  | "COMMISSION,WITHDRAW";
export type TransactionStatus =
  | "PAYMENT_PENDING"
  | "PAYMENT_FAILED"
  | "PAYMENT_SUCCESS"
  | "SHIPPING"
  | "FINISHED";
export type SubscriptionType =
  | "REGISTER_TRIAL"
  | "CANCEL_MEMBERSHIP"
  | "BUY_MEMBERSHIP";

export type CommissionType = "PVC" | "SUBSCRIPTION";

export type PVCProductItem = {
  _id: string;
  glowave: Glowave;
  product: Product;
  title: string;
  subTitle: string;
  quantity: number;
  unitPrice: number;
  frontCard: string;
  backCard: string;
};

// get list invoices
export type TransactionItem = {
  receiveAddress: ReceiveAddress;
  _id: string;
  orderId: string;
  type: TransactionType;
  user: {
    _id: string;
    email: string;
    userId: string;
    firstName: string;
    lastName: string;
  };
  subscriptionTrial: boolean;
  subscriptionType: SubscriptionType;
  subscriptionPriceId: string;
  subscriptionId: string;
  subscriptionGlowave: number;
  subscriptionUnitPrice: number;
  subscriptionTier: "FREE" | "BASIC" | "PREMIUM";
  subscriptionPaymentType: "MONTHLY" | "YEARLY";
  subscriptionTeam: {
    _id: string;
  };
  status: TransactionStatus;
  paymentMethod: string;
  originalAmount: number;
  amount: number;
  pvcProducts: PVCProductItem[];
  createdAt: string;
};

export type TransactionListRequest = {
  page: number;
  limit: number;
  q?: string;
  from?: string;
  to?: string;
  type?: TransactionType;
  commissionType?: CommissionType;
  status?: TransactionStatus;
  accountType?: "R";
  sortBy?: string;
  orderBy?: "asc" | "desc";
};

export type TransactionListResponse = {
  status: number;
  message: string;
  payload: {
    data: TransactionItem[];
    total: number;
    totalAmount: number;
  };
};
