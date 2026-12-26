import { useState, useEffect } from 'react'
import { X, ShoppingBag, Trash2, Minus, Plus, Check, MessageCircle } from 'lucide-react'
import { waLink, buildOrderMessage, rupiah } from '../data/site'
import { saveOrder } from '../data/api'

const inputClass =
  'w-full bg-[#0B0908]/70 border border-[#F4B183]/20 rounded-xl px-4 py-3 text-sm text-[#F7EFE7] placeholder:text-[#B9ADA4]/60 focus:outline-none focus:border-[#F4B183]'

const labelClass =
  'block text-[11px] font-bold text-[#F4B183] uppercase tracking-[0.16em] mb-2'

export default function CartDrawer({ open, onClose, cart, onQty, onRemove, onClear, onToast, onOrderSaved }) {
  const [customerName, setCustomerName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const subtotal = cart.reduce((s, i) => s + i.total * i.qty, 0)
  const totalItems = cart.reduce((s, i) => s + i.qty, 0)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const orderForMessage = cart.map((item) => ({
    name: item.name,
    qty: item.qty,
    spice: item.spiceLabel,
    extras: item.extras,
    total: item.total * item.qty,
  }))

  const handleSaveOrder = async () => {
    if (!customerName.trim()) {
      setError('Mohon isi nama pemesan terlebih dahulu.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await saveOrder({
        customerName,
        items: orderForMessage,
        total: subtotal,
      })
      onToast('Pesanan tersimpan atas nama ' + customerName.trim())
      onClear()
      onClose()
      onOrderSaved?.(customerName.trim())
    } catch (err) {
      setError(err.message || 'Gagal menyimpan pesanan ke database.')
    } finally {
      setLoading(false)
    }
  }

  const finalWaLink = waLink(buildOrderMessage(orderForMessage, customerName))

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Keranjang pesanan">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#151110] border-l border-[#F4B183]/15 w-full max-w-md h-full flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-[#F4B183]/12">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#F4B183]" />
            <h2 className="font-display font-bold text-xl text-[#F7EFE7]">Keranjang Pesanan</h2>
            <span className="bg-[#F4B183] text-[#0B0908] text-xs font-bold rounded-full px-2 py-0.5">{totalItems}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="p-2 rounded-full hover:bg-white/10 text-[#F7EFE7] min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 bg-[#0B0908] border-b border-[#F4B183]/12">
          <label htmlFor="customer-name-input" className={labelClass}>
            Nama Pemesan <span className="text-[#F4B183]">*</span>
          </label>
          <input
            id="customer-name-input"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Contoh: Budi Santoso"
            className={inputClass}
          />
          {error && <p role="alert" className="text-xs text-[#FFD3A8] mt-1.5 font-semibold">{error}</p>}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#5B0E16] flex items-center justify-center text-[#F4B183]">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-[#F7EFE7] font-semibold">Keranjang masih kosong</p>
              <p className="text-sm text-[#B9ADA4]">Pilih nasi goreng favorit dan racik sesuai selera Anda.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.uid} className="border border-[#F4B183]/15 rounded-2xl p-4 space-y-3 bg-[#0B0908]">
                <div className="flex justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-[#F7EFE7] text-sm">{item.name}</h3>
                    <p className="text-xs text-[#B9ADA4] mt-0.5">
                      {item.portionLabel} · {item.spiceLabel}
                    </p>
                    {item.extras?.length > 0 && (
                      <p className="text-xs text-[#F4B183] mt-1">
                        + {item.extras.map((e) => e.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.uid)}
                    aria-label={`Hapus ${item.name}`}
                    className="p-1.5 text-[#B9ADA4] hover:text-[#F4B183] h-fit rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center border border-[#F4B183]/20 rounded-lg bg-[#151110]">
                    <button
                      type="button"
                      onClick={() => onQty(item.uid, -1)}
                      aria-label="Kurangi jumlah"
                      className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center text-[#F7EFE7] hover:bg-white/10 rounded-l-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold w-8 text-center text-[#F7EFE7]">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onQty(item.uid, 1)}
                      aria-label="Tambah jumlah"
                      className="p-1.5 min-w-[32px] min-h-[32px] flex items-center justify-center text-[#F7EFE7] hover:bg-white/10 rounded-r-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm font-bold text-[#F4B183]">{rupiah(item.total * item.qty)}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-[#F4B183]/12 space-y-3 bg-[#151110]">
            <div className="flex justify-between text-sm text-[#B9ADA4]">
              <span>Total ({totalItems} item)</span>
              <span className="font-bold text-lg text-[#F4B183]">{rupiah(subtotal)}</span>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={handleSaveOrder}
              className="w-full bg-[#5B0E16] hover:bg-[#8A1C28] text-[#F7EFE7] border border-[#F4B183]/30 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors min-h-[44px] disabled:opacity-60"
            >
              <Check className="w-4 h-4" />
              <span>{loading ? 'Menyimpan...' : 'Simpan Pesanan ke DB'}</span>
            </button>
            <a
              href={finalWaLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!customerName.trim()) {
                  e.preventDefault()
                  setError('Mohon isi nama pemesan terlebih dahulu sebelum ke WhatsApp.')
                }
              }}
              className="w-full bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors min-h-[48px]"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Kirim Pesanan via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full text-xs text-[#B9ADA4] hover:text-[#F4B183] py-1 transition-colors"
            >
              Kosongkan keranjang
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
