import { useState } from 'react'
import { Menu as MenuIcon, X, ShoppingBag, Calendar } from 'lucide-react'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'Tentang' },
  { href: '#reservasi', label: 'Reservasi' },
  { href: '#news', label: 'Promo' },
  { href: '#contact', label: 'Kontak' },
]

export default function Navbar({
  scrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  totalItems,
  onOpenCart,
}) {
  const [activeHash, setActiveHash] = useState('#home')

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setActiveHash(href)
    const el = document.querySelector(href)
    if (el) {
      el.classList.remove('pulse-click')
      void el.offsetWidth
      el.classList.add('pulse-click')
      setTimeout(() => el.classList.remove('pulse-click'), 500)
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6">
      <div
        className={`max-w-6xl mx-auto glass rounded-full h-16 pl-4 pr-3 sm:pl-6 sm:pr-4 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'shadow-2xl shadow-black/60 scale-[0.98]' : 'shadow-lg shadow-black/30 scale-100'
        }`}
      >
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 rounded-full bg-[#F4B183] text-[#0B0908] flex items-center justify-center font-bold text-sm transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
            NF
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-[#F7EFE7]">
            Nurma <span className="text-[#F4B183]">Food</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => {
            const active = activeHash === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-300 active:scale-95 ${
                  active
                    ? 'bg-[#F4B183] text-[#0B0908] font-bold shadow-lg shadow-[#F4B183]/20'
                    : 'text-[#F7EFE7]/80 hover:text-[#0B0908] hover:bg-[#F4B183]/80'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full text-[#F7EFE7] hover:bg-white/10 transition-all duration-300 active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label={`Buka keranjang, ${totalItems} item`}
          >
            <ShoppingBag className="w-5 h-5 transition-transform hover:scale-110" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#F4B183] text-[#0B0908] text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                {totalItems}
              </span>
            )}
          </button>
          <a
            href="#reservasi"
            onClick={(e) => handleNavClick(e, '#reservasi')}
            className="hidden sm:inline-flex bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] px-4 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 active:scale-95 items-center gap-1.5 min-h-[44px]"
          >
            <Calendar className="w-4 h-4" />
            <span>Reservasi</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-full text-[#F7EFE7] hover:bg-white/10 transition-all duration-300 active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Menu navigasi"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-3 glass rounded-3xl p-4 flex flex-col gap-1 shadow-2xl shadow-black/65">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                setMobileMenuOpen(false)
                handleNavClick(e, link.href)
              }}
              className="text-base font-medium text-[#F7EFE7] hover:text-[#F4B183] px-4 py-3 rounded-2xl hover:bg-white/5 transition-all duration-200 active:scale-95"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservasi"
            onClick={(e) => {
              setMobileMenuOpen(false)
              handleNavClick(e, '#reservasi')
            }}
            className="bg-[#F4B183] text-[#0B0908] px-5 py-3 rounded-full font-bold text-center mt-2 flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <Calendar className="w-5 h-5" />
            <span>Reservasi Meja</span>
          </a>
        </div>
      )}
    </header>
  )
}
