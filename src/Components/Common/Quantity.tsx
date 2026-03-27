import { useCallback } from 'react'

type QuantityProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  className?: string
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export default function Quantity({
  value,
  onChange,
  min = 1,
  max = 999,
  className = '',
}: QuantityProps) {
  const safeValue = clamp(Number.isFinite(value) ? value : min, min, max)

  const dec = useCallback(() => {
    onChange(clamp(safeValue - 1, min, max))
  }, [onChange, safeValue, min, max])

  const inc = useCallback(() => {
    onChange(clamp(safeValue + 1, min, max))
  }, [onChange, safeValue, min, max])

  const setFromInput = useCallback(
    (raw: string) => {
      // Chỉ cho phép nhập số (loại bỏ hết ký tự không phải chữ số)
      const digits = raw.replace(/\D/g, '')
      if (!digits) {
        onChange(min)
        return
      }
      const parsed = Number(digits)
      if (!Number.isFinite(parsed)) {
        onChange(min)
        return
      }
      onChange(clamp(parsed, min, max))
    },
    [onChange, min, max]
  )

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-sm border-2 border-[#c9a227]/40 bg-[#fff9f0]/90 px-2 py-1 ${className}`}
      aria-label="Quantity"
    >
      <button
        type="button"
        onClick={dec}
        disabled={safeValue <= min}
        className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-[#c9a227]/30 text-[#8b2500] hover:bg-[#8b2500]/5 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Giảm số lượng"
      >
        <span className='mb-1 text-2xl'>-</span>
      </button>

      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        className="w-[2.5rem] text-center font-semibold tabular-nums text-[#3d2317] rounded-sm border border-transparent bg-transparent outline-none focus:border-[#c9a227]/60 focus:ring-2 focus:ring-[#c9a227]/30"
        value={String(safeValue)}
        aria-label="Số lượng"
        onChange={(e) => setFromInput(e.target.value)}
        onKeyDown={(e) => {
          const allowedKeys = [
            'Backspace',
            'Delete',
            'ArrowLeft',
            'ArrowRight',
            'Tab',
            'Home',
            'End',
          ]

          if (e.ctrlKey || e.metaKey) return
          if (allowedKeys.includes(e.key)) return
          if (/^\d$/.test(e.key)) return

          // Chặn các phím khác (vd: e/E, +, -, ., space,...)
          e.preventDefault()
        }}
      />

      <button
        type="button"
        onClick={inc}
        disabled={safeValue >= max}
        className="inline-flex h-5 w-5 items-center justify-center rounded-sm border border-[#c9a227]/30 text-[#8b2500] hover:bg-[#8b2500]/5 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Tăng số lượng"
      >
        <span className='mb-1'>+</span>
        
      </button>

      {/* <span className="ml-1 text-xs text-[#6b5344] whitespace-nowrap">/ {max}</span> */}
    </div>
  )
}

