import { useState, useEffect } from 'react'
import { X, Flame, Sparkles, Check, ShoppingBag, Minus, Plus } from 'lucide-react'
import toppingsData from '../data/toppings.json'
import { rupiah } from '../data/site'

const SPICE_LEVELS = [
  { id: 'original', label: 'Original', desc: 'Gurih tanpa pedas', add: 0 },
  { id: 'sedang', label: 'Sedang', desc: 'Sedikit cabai rawit', add: 0 },
  { id: 'pedas', label: 'Pedas', desc: 'Cabai melimpah', add: 2000 },
  { id: 'super', label: 'Super Pedas', desc: 'Level maksimal', add: 4000 },
]

const PORTIONS = [
  { id: 'reguler', label: 'Reguler', desc: '1 porsi', add: 0 },
  { id: 'jumbo', label: 'Jumbo', desc: 'Porsi besar', add: 5000 },
]

const labelClass =
  'block text-[11px] font-bold text-[#F4B183] uppercase tracking-[0.16em] mb-2'

export default function BuilderModal({ item, onClose, onAdd }) {
  const [portion, setPortion] = useState(PORTIONS[0])
  const [spice, setSpice] = useState(SPICE_LEVELS[0])
  const [selectedToppings, setSelectedToppings] = useState([])
  const [qty, setQty] = useState(1)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const toggleTopping = (topping) => {
    setSelectedToppings((prev) =>
      prev.some((t) => t.id === topping.id)
        ? prev.filter((t) => t.id !== topping.id)
        : [...prev, topping]
    )
  }

  const toppingsTotal = selectedToppings.reduce((s, t) => s + t.price, 0)
  const unitTotal = item.price + portion.add + spice.add + toppingsTotal
  const grandTotal = unitTotal * qty

  const handleAdd = () => {
    onAdd({
      uid: `${item.id}-${Date.now()}`,
      id: item.id,
      name: item.name,
      portionLabel: portion.label,
      spiceLabel: spice.label,
      extras: selectedToppings,
      total: unitTotal,
      qty,
    })
    onClose()
  }

  const optionClass = (active) =>
    `text-left border-2 rounded-xl transition-colors ${
      active
        ? 'border-[#F4B183] bg-[#F4B183]/10'
        : 'border-[#F4B183]/15 hover:border-[#F4B183]/45 bg-[#0B0908]/50'
    }`

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label={`Racik ${item.name}`}>
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#151110] border border-[#F4B183]/20 w-full max-w-lg max-h-[92vh] sm:max-h-[88vh] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        <div className="relative h-36 sm:h-44 bg-[#0B0908] shrink-0">
          <img src={item.image} alt={item.alt} className="w-full h-full object-cover" width="600" height="176" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151110] via-[#0B0908]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup racik menu"
            className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 text-[#F7EFE7] rounded-full p-2 min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-3 left-5 right-5">
            <h2 className="font-display font-bold text-2xl text-[#F7EFE7]">{item.name}</h2>
            <p className="text-xs text-[#B9ADA4] line-clamp-1">{item.description}</p>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          <div>
            <p className={labelClass}>Pilih Porsi</p>
            <div className="grid grid-cols-2 gap-3">
              {PORTIONS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPortion(p)}
                  aria-pressed={portion.id === p.id}
                  className={`${optionClass(portion.id === p.id)} p-3`}
                >
                  <p className="font-bold text-sm text-[#F7EFE7]">{p.label}</p>
                  <p className="text-xs text-[#B9ADA4]">{p.desc}</p>
                  <p className="text-xs font-semibold text-[#F4B183] mt-1">
                    {p.add === 0 ? 'Gratis' : `+${rupiah(p.add)}`}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className={`${labelClass} flex items-center gap-1`}>
              <Flame className="w-3.5 h-3.5" /> Level Pedas
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SPICE_LEVELS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSpice(s)}
                  aria-pressed={spice.id === s.id}
                  className={`${optionClass(spice.id === s.id)} p-2.5`}
                >
                  <p className="font-bold text-xs text-[#F7EFE7]">{s.label}</p>
                  <p className="text-[11px] text-[#B9ADA4]">{s.desc}</p>
                  <p className="text-[11px] font-semibold text-[#F4B183] mt-0.5">
                    {s.add === 0 ? 'Gratis' : `+${rupiah(s.add)}`}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className={`${labelClass} flex items-center gap-1`}>
              <Sparkles className="w-3.5 h-3.5" /> Topping Tambahan
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {toppingsData.map((t) => {
                const active = selectedToppings.some((s) => s.id === t.id)
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTopping(t)}
                    aria-pressed={active}
                    className={`flex items-center justify-between border-2 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#F4B183] bg-[#F4B183]/10'
                        : 'border-[#F4B183]/15 hover:border-[#F4B183]/40 bg-[#0B0908]/50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded flex items-center justify-center border ${
                        active ? 'bg-[#F4B183] border-[#F4B183] text-[#0B0908]' : 'border-[#B9ADA4]/50'
                      }`}>
                        {active && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-xs font-semibold text-[#F7EFE7]">{t.name}</span>
                    </span>
                    <span className="text-[11px] font-bold text-[#F4B183]">+{rupiah(t.price)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className={labelClass}>Jumlah</span>
            <div className="flex items-center border border-[#F4B183]/20 rounded-xl bg-[#0B0908]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Kurangi jumlah porsi"
                className="p-2.5 text-[#F7EFE7] hover:bg-white/10 rounded-l-xl min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-sm w-10 text-center text-[#F7EFE7]">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(20, q + 1))}
                aria-label="Tambah jumlah porsi"
                className="p-2.5 text-[#F7EFE7] hover:bg-white/10 rounded-r-xl min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-[#F4B183]/12 bg-[#151110]">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors min-h-[48px]"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Tambah ke Keranjang · {rupiah(grandTotal)}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
