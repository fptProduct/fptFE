export type WithdrawRequest = {
  amount: number;
};

export type WithdrawResponse = {
  status: number;
  message: string;
  payload: {
    _id: string;
    orderId: string;
    type: string;
    user: string;
    userType: string;
    stripeTransferId: string;
    status: string;
    originalAmount: number;
    amount: number;
    pvcProducts: string[];
    createdAt: string;
  };
};
