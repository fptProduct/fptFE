import { api } from '../../lib/axios'
import { PaymentEndPoints } from './constant'
import type { PaymentResponse } from './type'


export async function PaymentMethods() {
  const res = await api.post<PaymentResponse>(
    PaymentEndPoints.PaymentMethods
  )

  return res.data
}

