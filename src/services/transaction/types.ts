// Transaction
export type ReceiveAddress = {
  firstName: string;
  lastName: string;
  companyName: string;
  additionalAddress: string;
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
