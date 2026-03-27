import React, { useEffect, useState } from 'react'

import hero1 from '../../assets/mam-co-img.png'
import hero2 from '../../assets/mam-co1-img.jpg'
import hero3 from '../../assets/mam-co2-img.jpg'
import hero4 from '../../assets/mam-co3-img.jpg'
import arrowLeft from '../../assets/arrow-left-icon.svg'
import arrowRight from '../../assets/arrow-right-icon.svg'

const images = [
  { src: hero1, alt: 'Mâm cúng tổng hợp' },
  { src: hero2, alt: 'Mâm cúng truyền thống 1' },
  { src: hero3, alt: 'Mâm cúng truyền thống 2' },
  { src: hero4, alt: 'Mâm cúng truyền thống 3' },
]

const AUTOPLAY_INTERVAL = 5000

const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_INTERVAL)
    return () => clearInterval(timer)
  }, [])

  const currentImage = images[currentIndex]

  return (
    <section className="w-full mb-10">
      <div className="relative w-full overflow-hidden rounded-2xl bg-muted shadow-sm">
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="w-full h-[260px] md:h-[360px] lg:h-[420px] object-cover"
        />

        <button
          type="button"
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full bg-primary/90 p-2 text-primary-foreground hover:bg-primary transition-colors"
          aria-label="Ảnh trước"
        >
          <img src={arrowLeft} alt="" className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full bg-primary/90 p-2 text-primary-foreground hover:bg-primary transition-colors"
          aria-label="Ảnh sau"
        >
          <img src={arrowRight} alt="" className="w-5 h-5" />
        </button>

        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-4 pointer-events-none">
          {/* spacer để giữ khoảng cho dots, không cần nội dung */}
        </div>

        <div className="absolute inset-x-0 bottom-2 flex justify-center gap-2">
          {images.map((_, index) => (
            <span
              key={index}
              className={`h-1.5 w-6 rounded-full transition-colors ${
                index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection