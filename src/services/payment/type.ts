export type PaymentResponse = {
  checkoutUrl: string
  orderCode: string
  paymentLinkId: string
  cartTotal: number
  depositAmount: number
}