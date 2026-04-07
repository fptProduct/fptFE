import { CheckCircle2, CircleX } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'

import Breadcrumb from '../Components/Common/Breadcrumb'
import { RouteNames } from '../services/app/route-names'

export default function PaymentSuccessPage() {
  const [searchParams] = useSearchParams()

  const code = searchParams.get('code') ?? ''
  const status = (searchParams.get('status') ?? '').toUpperCase()
  const orderCode = searchParams.get('orderCode') ?? ''
  const paymentLinkId = searchParams.get('id') ?? ''
  const isCancelled = (searchParams.get('cancel') ?? '').toLowerCase() === 'true'

  const isPaid = !isCancelled && (status === 'PAID' || code === '00')

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10">
      <Breadcrumb
        data={[
          { name: 'Trang chủ', link: RouteNames.Home },
          { name: 'Thanh toán thành công' },
        ]}
        className="mb-6 text-sm"
      />

      <div className="rounded-2xl border border-[#c9a227]/35 bg-[#fffaf1] p-6 shadow-sm md:p-8">
        <div className="mb-5 flex items-center gap-3">
          {isPaid ? (
            <CheckCircle2 className="h-7 w-7 text-emerald-600" aria-hidden />
          ) : (
            <CircleX className="h-7 w-7 text-rose-600" aria-hidden />
          )}
          <h1 className="text-xl font-bold text-[#3d2317] md:text-2xl">
            {isPaid ? 'Thanh toán thành công' : 'Thanh toán chưa hoàn tất'}
          </h1>
        </div>

        <p className="text-sm text-[#5c3d2e]">
          {isPaid
            ? 'Đơn của bạn đã được ghi nhận. Nhân viên sẽ liên hệ để xác nhận và hỗ trợ tiếp theo.'
            : 'Giao dịch chưa thành công hoặc đã bị hủy. Bạn có thể thử lại từ trang thanh toán.'}
        </p>

        <dl className="mt-5 space-y-2 rounded-xl border border-[#c9a227]/25 bg-white/70 p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-[#6b5344]">Mã trạng thái</dt>
            <dd className="font-semibold text-[#3d2317]">{code || '-'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#6b5344]">Trạng thái</dt>
            <dd className="font-semibold text-[#3d2317]">{status || '-'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#6b5344]">Mã đơn</dt>
            <dd className="font-semibold tabular-nums text-[#3d2317]">{orderCode || '-'}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#6b5344]">Payment Link ID</dt>
            <dd className="max-w-[60%] truncate text-right font-medium text-[#3d2317]" title={paymentLinkId}>
              {paymentLinkId || '-'}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={RouteNames.Home}
            className="inline-flex rounded-xl bg-[#8b2500] px-5 py-2.5 text-sm font-semibold text-[#fff8e7] hover:bg-[#6d1d00]"
          >
            Về trang chủ
          </Link>
          <Link
            to={RouteNames.Payment}
            className="inline-flex rounded-xl border border-[#c9a227]/50 px-5 py-2.5 text-sm font-semibold text-[#8b2500] hover:bg-[#8b2500]/8"
          >
            Quay lại thanh toán
          </Link>
        </div>
      </div>
    </section>
  )
}

