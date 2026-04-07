import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { cn } from '../../lib/utils'
import { RouteNames } from '../../services/app/route-names'
import { useCart } from '../../services/cart/hook'
import AppSelect from './AppSelect'
import AppSheet from './AppSheet'
import { ShoppingCart, Trash2 } from 'lucide-react'
import { useMediaQuery } from 'usehooks-ts'

import defaultCartImg from '../../assets/mam-co-img.png'

function resolveCartImageUrl(raw: unknown) {
  if (typeof raw !== 'string') return ''
  const url = raw.trim()
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url
  const env = import.meta.env as unknown as Record<string, string | undefined>
  const apiOrigin = env.VITE_API_URL ?? env.REACT_PUBLIC_API_URL
  if (apiOrigin && url.startsWith('/')) return `${apiOrigin}${url}`
  return url
}

export function Header() {
  const navigate = useNavigate()
  const navLinkClass =
    'px-3 py-2 text-sm font-medium rounded-md text-[#f5e6c8] hover:bg-[#8b2500]/20 hover:text-[#fff8e7] transition-colors'

  const safeGet = (key: string) => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  }

  const getStoredUserName = () => {
    const raw = safeGet('user')
    if (!raw) return null
    try {
      const parsed = JSON.parse(raw) as unknown
      if (typeof parsed === 'object' && parsed && 'name' in parsed) {
        const name = (parsed as { name?: unknown }).name
        return typeof name === 'string' ? name : null
      }
      return null
    } catch {
      return null
    }
  }

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => Boolean(safeGet('token')))
  const [userName, setUserName] = useState<string | null>(() => getStoredUserName())
  const [selectedAction, setSelectedAction] = useState('')
  const [openCartSheet, setOpenCartSheet] = useState(false)
  useEffect(() => {
    const sync = () => {
      setIsLoggedIn(Boolean(safeGet('token')))
      setUserName(getStoredUserName())
    }

    window.addEventListener('auth:changed', sync)
    return () => window.removeEventListener('auth:changed', sync)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { cartItems, totalItems, onDeleteCart, loadingDeleteCart } = useCart()

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, row) => sum + (Number.isFinite(row.lineTotal) ? row.lineTotal : 0), 0),
    [cartItems],
  )

  const avatarLetter = (userName?.trim()?.[0] ?? 'U').toUpperCase()

  const accountOptions = [
    { label: 'Thông tin cá nhân', value: 'profile' },
    { label: 'Đăng xuất', value: 'logout' },
  ]

  const isMobile = useMediaQuery('(max-width: 1023px)', {
    initializeWithValue: false,
    defaultValue: false,
  })

  const cartSheetContentClassName = useMemo(
    () =>
      cn(
        'z-[9999] flex min-h-0 w-full flex-col gap-0 overflow-hidden border-none shadow-lg bg-[#fffcf7]',
        isMobile
          ? // Cần chiều cao cụ thể (không dùng h-auto) để flex-1 ở danh sách nhận đủ không gian cuộn
            'h-[88dvh] max-h-[92dvh] rounded-t-2xl pt-5'
          : 'h-[100dvh] max-h-[100dvh] p-4 md:p-6 lg:h-screen lg:max-h-screen lg:w-[min(811px,100vw)] lg:max-w-[min(811px,100vw)] lg:rounded-l-2xl lg:rounded-tr-none',
      ),
    [isMobile],
  )

  const handleAccountAction = (value: string) => {
    setSelectedAction(value)

    if (value === 'logout') {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.dispatchEvent(new Event('auth:changed'))
      navigate(RouteNames.Login)
    }

    if (value === 'profile') {
      navigate(RouteNames.Profile)
    }

    setSelectedAction('')
  }

  return (
    <header className="w-full sticky top-0 z-50 isolate border-b border-[#c9a227]/30 text-[#f5e6c8] supports-[backdrop-filter]:backdrop-blur-[2px] shadow-[0_8px_24px_-18px_rgba(0,0,0,0.75)]">
      <div
  aria-hidden
  className="absolute inset-0 -z-10 pointer-events-none backdrop-blur-md"
  style={{
    background:
      "linear-gradient(to bottom, rgba(43,25,19,0.94), rgba(43,25,19,0.88), rgba(43,25,19,0.84))",
    maskImage:
      "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
    WebkitMaskImage:
      "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
  }}
/>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to={RouteNames.Home} className="flex items-center gap-2">
          <img src="/src/assets/logo.png" alt="logo" className='w-12 h-12'></img>
          <span className="text-xl font-bold tracking-tight text-[#f5e6c8]">
            Mâm Cỗ Việt
          </span>
          <div className='border border-[#c9a227]/30 h-10 '></div>
          <div>
            <p className='font-medium text-base font-manrope'>Hotline</p>
            <p className='font-roboto font-bold text-[#c89b3c]'>1900 1234</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink
            to={RouteNames.PrayerArticles}
            className={({ isActive }) =>
              `${navLinkClass} ${isActive ? 'bg-primary text-primary-foreground hover:bg-primary/80' : ''}`
            }
          >
            Các bài văn khấn
          </NavLink>

          <NavLink
            to={RouteNames.Products}
            className={({ isActive }) =>
              `${navLinkClass} ${isActive ? 'bg-primary text-primary-foreground hover:bg-primary/80' : ''}`
            }
          >
            Sản phẩm & Combo
          </NavLink>

          {/* <NavLink
            to={RouteNames.Home}
            className={({ isActive }) =>
              `${navLinkClass} ${isActive ? 'bg-primary text-primary-foreground hover:bg-primary/80' : ''}`
            }
          >
            Trang chủ
          </NavLink> */}

          <button
            type="button"
            onClick={() => setOpenCartSheet(true)}
            className='relative rounded-md p-1 hover:bg-[#8b2500]/20 transition-colors'
            aria-label='Mở giỏ hàng'
          >
            <ShoppingCart className="w-5 h-5" />
            <div className='flex items-center justify-center rounded-full bg-[#8b2500] h-[18px] w-[18px] absolute -top-1 -right-1'>
              <span className='text-xs'>{totalItems}</span>
            </div>
          </button>

          {isLoggedIn ? (
            <AppSelect
              value={selectedAction}
              onValueChange={handleAccountAction}
              options={accountOptions}
              placeholder={avatarLetter}
              classNameTrigger="w-9 h-9 border-none rounded-full bg-[#c89b3c] flex items-center justify-center hover:bg-[#c89b3c]/90 transition-colors text-sm font-medium text-[#2a1a14] [&_svg]:hidden"
              classNameContent="z-[60] !w-[190px] [&_[data-slot=select-item]]:!text-black [&_[data-slot=select-item]:hover]:text-foreground [&_[data-slot=select-item][data-highlighted]]:text-foreground [&_[data-slot=select-item]:hover]:!text-black/60"
            />
          ) : (
            <>
              <NavLink
                to={RouteNames.Login}
                className={({ isActive }) =>
                  `${navLinkClass} ${isActive ? 'bg-primary text-primary-foreground' : ''}`
                }
              >
                Đăng nhập
              </NavLink>
              <NavLink
                to={RouteNames.Signup}
                className={({ isActive }) =>
                  `${navLinkClass} ${isActive ? 'bg-primary text-primary-foreground' : ''}`
                }
              >
                Đăng ký
              </NavLink>
            </>
          )}
        </nav>
      </div>

      <AppSheet
        open={openCartSheet}
        onOpenChange={setOpenCartSheet}
        side={isMobile ? 'bottom' : 'right'}
        classNameContent={cartSheetContentClassName}
        classNameHeader={cn(
          'shrink-0 border-b border-[#c9a227]/30 flex-row justify-between items-center gap-3',
          isMobile ? 'px-0 py-4' : '!pb-3 p-0',
        )}
        hideDefaultCloseButton
        headerChildren={
          <div className="text-left">
            <p className="text-base font-semibold text-[#3d2317]">Giỏ hàng</p>
          </div>
        }
      >
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden lg:gap-0">
          <div
            className="min-h-0 flex-1 basis-0 touch-pan-y overflow-y-scroll overscroll-y-contain py-2 text-sm text-[#4a3728] max-lg:py-4 max-lg:px-0.5"
            style={{ WebkitOverflowScrolling: 'touch' } as CSSProperties}
          >
            {cartItems.length === 0 ? (
              <p>Chưa có sản phẩm trong giỏ hàng.</p>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const imgSrc = resolveCartImageUrl(item.image) || defaultCartImg
                  const title = item.name?.trim() || item.type
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg border border-[#c9a227]/35 bg-[#fffaf1] px-3 py-3 max-lg:min-h-[4.5rem] sm:gap-3 sm:px-3"
                    >
                      <img
                        src={imgSrc}
                        alt={title}
                        loading="lazy"
                        className="size-11 shrink-0 rounded-md object-cover shadow-sm ring-1 ring-[#c9a227]/20 sm:size-12"
                        onError={(e) => {
                          e.currentTarget.onerror = null
                          e.currentTarget.src = defaultCartImg
                        }}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#3d2317]" title={title}>
                          {title}
                        </p>
                        <p className="text-xs text-[#6b5344]">
                          SL: {item.quantity}
                          {item.name ? (
                            <span className="text-[#9a8878]"> · {item.type}</span>
                          ) : null}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <p className="text-sm font-semibold tabular-nums text-[#8b2500] whitespace-nowrap">
                          {item.lineTotal.toLocaleString('vi-VN')} ₫
                        </p>
                        <button
                          type="button"
                          onClick={() => onDeleteCart({ itemId: item.itemId })}
                          disabled={loadingDeleteCart}
                          className="inline-flex items-center justify-center rounded-md border border-[#c9a227]/35 p-1.5 text-[#8b2500] hover:bg-[#8b2500]/8 disabled:cursor-not-allowed disabled:opacity-60"
                          aria-label="Xóa khỏi giỏ hàng"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {cartItems.length > 0 ? (
            <div className="shrink-0 border-t border-[#c9a227]/30 bg-[#fff9f2] px-0 pt-4 shadow-[0_-4px_16px_-8px_rgba(61,35,23,0.12)] max-lg:pt-4">
              <div className="mb-3 flex items-center justify-between gap-3 text-sm max-lg:mb-4">
                <span className="text-[#6b5344]">Tạm tính</span>
                <span className="font-bold tabular-nums text-[#8b2500]">
                  {cartSubtotal.toLocaleString('vi-VN')} ₫
                </span>
              </div>
              <button
                type="button"
                className="w-full rounded-xl bg-[#8b2500] py-3.5 text-sm font-semibold text-[#fff8e7] shadow-sm transition hover:bg-[#6d1d00] active:bg-[#5c1800] max-lg:py-4"
                onClick={() => {
                  setOpenCartSheet(false)
                  navigate(RouteNames.Payment)
                }}
              >
                Đặt món ăn
              </button>
            </div>
          ) : null}
        </div>
      </AppSheet>
    </header>
  )
}


