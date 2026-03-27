import { useState } from 'react'
import { ChevronDown, ChevronUp, ScrollText } from 'lucide-react'

import Breadcrumb from '../Components/Common/Breadcrumb'
import { RouteNames } from '../services/app/route-names'

type PrayerItem = {
  id: string
  title: string
  englishTitle?: string
  content: string
}

// Dữ liệu hiện nằm ở file .js nên chưa có typing chính thức
// @ts-expect-error - JS module without declaration file
import { offeringPrayers as rawOfferingPrayers } from '../Components/Home/prayers'

const offeringPrayers = rawOfferingPrayers as PrayerItem[]

export function PrayerArticlesPage() {
  const [openIndexes, setOpenIndexes] = useState<number[]>([])

  const toggleItem = (idx: number) => {
    setOpenIndexes((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]))
  }

  return (
    <section className="w-full max-w-5xl mx-auto text-left animate-fade-in">
      <Breadcrumb
        data={[
          { name: 'Trang chủ', link: RouteNames.Home },
          { name: 'Các bài văn khấn' },
        ]}
        className="mb-6"
        linkClassName="!text-[#c89b3c] text-sm font-medium transition-colors underline-offset-4 hover:underline"
        currentClassName="!text-accent text-sm font-semibold"
        separatorClassName="opacity-50"
      />

      <article className="relative overflow-hidden rounded-sm border-4 border-double border-[#7a1f1f] bg-[#fffcf7] shadow-[0_12px_40px_-12px_rgba(60,20,10,0.35)]">
        <header className="bg-gradient-to-br from-[#5c1a1a] via-[#722f1f] to-[#4a1515] px-6 py-6 md:px-8 md:py-7 border-b-4 border-[#c9a227]/40">
          <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#f5e6c8]/80 font-medium">
            Mâm cỗ Việt · Văn khấn cổ truyền
          </p>
          <h1 className="mt-2 text-2xl md:text-4xl font-bold text-[#fff8e7] font-serif">
            Các bài văn khấn
          </h1>
          <p className="mt-2 text-sm text-[#f5e6c8]/85">
            Bấm vào từng mục để mở/đóng nội dung. Bạn có thể cập nhật phần nội dung sau.
          </p>
        </header>

        <div className="p-5 md:p-7 space-y-3 bg-gradient-to-b from-[#fffcf7] to-[#faf3e8]">
          {offeringPrayers.map((prayer, idx) => {
            const isOpen = openIndexes.includes(idx)
            return (
              <section
                key={prayer.id}
                className="rounded-sm border border-[#c9a227]/35 bg-[#fffaf1] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full px-4 py-3 md:px-5 md:py-4 flex items-center justify-between gap-3 text-left hover:bg-[#8b2500]/[0.03] transition-colors"
                >
                  <span className="text-sm md:text-base font-semibold text-[#3d2317]">{prayer.title}</span>
                  <span className="shrink-0 text-[#8b2500]">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 md:px-5 md:pb-5 text-sm text-[#4a3728] border-t border-[#c9a227]/25 leading-relaxed">
                    <div className="flex items-start gap-2 pt-3">
                      <ScrollText className="w-4 h-4 text-[#8b2500] mt-0.5 shrink-0" />
                      <div className="space-y-2">
                        {prayer.englishTitle ? (
                          <p className="text-xs text-[#8b2500] font-medium">({prayer.englishTitle})</p>
                        ) : null}
                        <p className="whitespace-pre-line">{prayer.content?.trim() || 'Chưa có nội dung.'}</p>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </article>
    </section>
  )
}

