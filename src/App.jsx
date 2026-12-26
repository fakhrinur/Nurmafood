import { useState, useEffect, useMemo, useRef } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import AboutSection from './components/AboutSection'
import ReservationSection from './components/ReservationSection'
import TestimonialSection from './components/TestimonialSection'
import CtaBanner from './components/CtaBanner'
import PromoSection from './components/PromoSection'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import BuilderModal from './components/BuilderModal'
import ReviewModal from './components/ReviewModal'
import { getReviews } from './data/api'

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [builderItem, setBuilderItem] = useState(null)
  const [reviews, setReviews] = useState([])
  const [reviewModal, setReviewModal] = useState(null)
  const [toastMessage, setToastMessage] = useState('')
  const toastTimer = useRef(null)

  const totalItems = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') setMobileMenuOpen(false) }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    getReviews()
      .then((data) => setReviews(data.reviews || []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll('main > section, main section#reservasi, footer#contact')
    const observed = []
    targets.forEach((el) => {
      if (el.id === 'home') return
      el.classList.add('reveal')
      observed.push(el)
    })
    if (!('IntersectionObserver' in window)) {
      observed.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    observed.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const triggerToast = (msg) => {
    setToastMessage(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToastMessage(''), 2500)
  }

  const addToCart = (entry) => {
    setCart((prev) => {
      const keyMatch = prev.find((c) =>
        c.id === entry.id &&
        c.portionLabel === entry.portionLabel &&
        c.spiceLabel === entry.spiceLabel &&
        JSON.stringify(c.extras.map((e) => e.id)) === JSON.stringify(entry.extras.map((e) => e.id))
      )
      if (keyMatch) {
        return prev.map((c) =>
          c.uid === keyMatch.uid ? { ...c, qty: c.qty + entry.qty } : c
        )
      }
      return [...prev, entry]
    })
    triggerToast('Ditambahkan ke keranjang')
  }

  const updateQty = (uid, delta) => {
    setCart((prev) => prev
      .map((c) => (c.uid === uid ? { ...c, qty: c.qty + delta } : c))
      .filter((c) => c.qty > 0)
    )
  }

  const removeCartItem = (uid) => setCart((prev) => prev.filter((c) => c.uid !== uid))

  return (
    <div className="min-h-screen bg-[#0B0908] text-[#F7EFE7] font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#F4B183] focus:text-[#0B0908] focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold"
      >
        Lewati ke konten utama
      </a>

      <Navbar
        scrolled={scrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        totalItems={totalItems}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content">
        <Hero />
        <MenuSection onOpenBuilder={setBuilderItem} />
        <AboutSection />
        <ReservationSection onToast={triggerToast} />
        <TestimonialSection reviews={reviews} />
        <CtaBanner />
        <PromoSection />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onQty={updateQty}
        onRemove={removeCartItem}
        onClear={() => setCart([])}
        onToast={triggerToast}
        onOrderSaved={(name) => setReviewModal({ customerName: name })}
      />

      {builderItem && (
        <BuilderModal
          item={builderItem}
          onClose={() => setBuilderItem(null)}
          onAdd={addToCart}
        />
      )}

      {reviewModal && (
        <ReviewModal
          customerName={reviewModal.customerName}
          onClose={() => setReviewModal(null)}
          onSaved={(review) => {
            setReviews((prev) => [review, ...prev])
            triggerToast('Terima kasih atas ulasannya!')
          }}
        />
      )}

      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#F4B183] text-[#0B0908] text-sm font-bold px-5 py-3 rounded-full shadow-2xl shadow-black/50 flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {totalItems > 0 && !cartOpen && !builderItem && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] font-bold px-5 py-3 rounded-full shadow-2xl shadow-black/50 flex items-center gap-2 text-sm transition-colors min-h-[48px]"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Lihat Keranjang ({totalItems})</span>
        </button>
      )}
    </div>
  )
}
