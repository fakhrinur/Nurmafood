import { useState, useEffect } from 'react'
import { X, Star, MessageCircle } from 'lucide-react'
import { saveReview } from '../data/api'

export default function ReviewModal({ customerName = '', onClose, onSaved }) {
  const [name, setName] = useState(customerName)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Nama pemesan wajib diisi.')
      return
    }
    if (!comment.trim()) {
      setError('Tulis pengalaman Anda terlebih dahulu.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const { review } = await saveReview({ customerName: name, rating, comment })
      onSaved(review)
      onClose()
    } catch (err) {
      setError(err.message || 'Gagal menyimpan ulasan.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full bg-[#0B0908]/70 border border-[#F4B183]/20 rounded-xl px-4 py-3 text-sm text-[#F7EFE7] placeholder:text-[#B9ADA4]/60 focus:outline-none focus:border-[#F4B183]'

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label="Tulis ulasan">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#151110] border border-[#F4B183]/20 w-full max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-[#F4B183]/12">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-[#F4B183]" />
            <h2 className="font-display font-bold text-xl text-[#F7EFE7]">Tulis Ulasan</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup ulasan"
            className="p-2 rounded-full hover:bg-white/10 text-[#F7EFE7] min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {error && (
            <div role="alert" className="bg-[#8A1C28]/50 border border-[#F4B183]/40 text-[#FFD3A8] p-3 rounded-xl text-sm font-semibold">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="review-name" className="block text-[11px] font-bold text-[#F4B183] uppercase tracking-[0.16em] mb-2">
              Nama Pemesan <span>*</span>
            </label>
            <input
              id="review-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className={inputClass}
            />
          </div>

          <div>
            <p className="block text-[11px] font-bold text-[#F4B183] uppercase tracking-[0.16em] mb-2">
              Rating
            </p>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  aria-label={`Beri ${n} bintang`}
                  aria-pressed={rating >= n}
                  className="p-1.5 rounded-lg hover:bg-white/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                >
                  <Star
                    className={`w-6 h-6 ${rating >= n ? 'fill-[#F4B183] text-[#F4B183]' : 'text-[#B9ADA4]/50'}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="review-comment" className="block text-[11px] font-bold text-[#F4B183] uppercase tracking-[0.16em] mb-2">
              Ulasan <span>*</span>
            </label>
            <textarea
              id="review-comment"
              rows="3"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Bagaimana rasa dan pelayanan Nurma Food?"
              className={inputClass}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-[#F4B183]/30 hover:bg-[#F4B183]/10 text-[#F7EFE7] font-semibold py-3 rounded-xl transition-colors min-h-[48px]"
            >
              Nanti Saja
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] font-bold py-3 rounded-xl transition-colors min-h-[48px] disabled:opacity-60"
            >
              {loading ? 'Mengirim...' : 'Kirim Ulasan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
