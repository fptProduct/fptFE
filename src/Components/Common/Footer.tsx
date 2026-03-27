export function Footer() {
  return (
    <footer className="w-full mt-10 border-t border-[#c9a227]/25 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="relative rounded-sm border border-[#c9a227]/20 bg-[#20120e]/40 p-6 md:p-8">
          {/* Đường viền trang trí */}
          <div className="pointer-events-none absolute inset-x-6 top-4 h-px bg-gradient-to-r from-[#c9a227]/0 via-[#c9a227]/40 to-[#c9a227]/0" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#f5e6c8]">
                Mâm Cỗ Việt - Đồ Cúng An Nhiên
              </p>
              <p className="text-xs text-[#f5e6c8]/80">
                © {new Date().getFullYear()} Tất cả quyền được bảo lưu.
              </p>
              <p className="text-xs text-[#f5e6c8]/80 max-w-md">
                Xin cảm ơn quý khách đã tin tưởng. Chúng tôi luôn chuẩn bị lễ vật chu đáo, đúng phong tục.
              </p>
            </div>

            <div className="space-y-3 text-left md:text-right">
              <p className="text-xs uppercase tracking-widest text-[#c89b3c]">Hotline tư vấn</p>
              <p className="text-base font-bold text-[#f5e6c8]">1900 1234</p>
              <p className="text-xs text-[#f5e6c8]/80">
                Làm việc tất cả các ngày trong tuần.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}


