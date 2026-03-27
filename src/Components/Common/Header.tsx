import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { RouteNames } from '../../services/app/route-names'
import { useCart } from '../../services/cart/hook'
import AppSelect from './AppSelect'
import AppSheet from './AppSheet'
import { ShoppingCart, Trash2 } from 'lucide-react'
import { useMediaQuery } from 'usehooks-ts'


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

  const { cartItems, cartTotalQuantity, onDeleteCart, loadingDeleteCart } = useCart()

  const avatarLetter = (userName?.trim()?.[0] ?? 'U').toUpperCase()

  const accountOptions = [
    { label: 'Thông tin cá nhân', value: 'profile' },
    { label: 'Đăng xuất', value: 'logout' },
  ]

  const isMobile = useMediaQuery('(max-width: 1023px)', {
    initializeWithValue: false,
    defaultValue: false,
  });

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
              <span className='text-xs'>{cartTotalQuantity}</span>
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
        classNameContent ="bg-[#fffcf7]"
        classNameHeader=" border-b border-[#c9a227]/30 !pb-3 p-0 flex-row justify-between items-center"
        hideDefaultCloseButton
        headerChildren={
          <div className="text-left">
            <p className="text-base font-semibold text-[#3d2317]">Giỏ hàng</p>
          </div>
        }
      >
        <div className="text-sm pt-3 text-[#4a3728]">
          {cartItems.length === 0 ? (
            <p>Chưa có sản phẩm trong giỏ hàng.</p>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-sm border border-[#c9a227]/35 bg-[#fffaf1] px-3 py-2"
                >
                  <div>
                    <p className="text-xs text-[#6b5344]">{item.type}</p>
                    <p className="text-sm text-[#3d2317]">SL: {item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-medium text-[#8b2500] whitespace-nowrap">
                      {item.lineTotal.toLocaleString('vi-VN')} ₫
                    </p>
                    <button
                      type="button"
                      onClick={() => onDeleteCart({ itemId: item.itemId })}
                      disabled={loadingDeleteCart}
                      className="inline-flex items-center justify-center rounded-sm border border-[#c9a227]/30 px-2 py-1 text-xs text-[#8b2500] hover:bg-[#8b2500]/5 disabled:opacity-60 disabled:cursor-not-allowed"
                      aria-label="Xóa khỏi giỏ hàng"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </AppSheet>
    </header>
  )
}


