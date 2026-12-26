import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { waLink, buildReservationMessage } from '../data/site'
import { saveReservation } from '../data/api'

const inputClass =
  'w-full bg-[#0B0908]/70 border border-[#F4B183]/20 rounded-xl px-4 py-3 text-sm text-[#F7EFE7] placeholder:text-[#B9ADA4]/60 focus:outline-none focus:border-[#F4B183] [color-scheme:dark]'

const labelClass =
  'block text-[11px] font-bold text-[#F4B183] uppercase tracking-[0.16em] mb-2'

export default function ReservationSection({ onToast }) {
  const [customerName, setCustomerName] = useState('')
  const [tableNumber, setTableNumber] = useState('01')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [time, setTime] = useState('18:00')
  const [guests, setGuests] = useState(2)
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleReserve = async (e) => {
    e.preventDefault()
    if (!customerName.trim()) {
      setError('Nama pemesan wajib diisi.')
      return
    }
    if (!tableNumber.toString().trim()) {
      setError('Nomor meja wajib diisi.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await saveReservation({
        customerName,
        tableNumber,
        date,
        time,
        guests,
        notes,
      })
      onToast(`Reservasi Meja #${tableNumber} tersimpan`)
      const msg = buildReservationMessage({ customerName, tableNumber, date, time, guests, notes })
      window.open(waLink(msg), '_blank')
    } catch (err) {
      setError(err.message || 'Gagal menyimpan reservasi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="reservasi" className="relative overflow-hidden bg-[#3D080D] py-24 scroll-mt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(138,28,40,0.65),transparent_55%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_80%,rgba(244,177,131,0.12),transparent_45%)]" aria-hidden="true" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-[2rem] p-6 sm:p-10 lg:p-12 shadow-2xl shadow-black/40">
          <div className="max-w-xl mb-10 space-y-3">
            <span className="inline-flex items-center gap-2 text-[#F4B183] text-xs font-bold uppercase tracking-[0.2em]">
              <Calendar className="w-4 h-4" /> Meja & Tempat
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F7EFE7]">
              Reservasi Meja Restoran
            </h2>
            <p className="text-[#B9ADA4] text-sm sm:text-base">
              Pilih nomor meja favorit Anda sebelum datang agar langsung siap disajikan.
            </p>
          </div>

          <form onSubmit={handleReserve} className="space-y-6">
            {error && (
              <div role="alert" className="bg-[#8A1C28]/50 border border-[#F4B183]/40 text-[#FFD3A8] p-3.5 rounded-xl text-sm font-semibold">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="res-name" className={labelClass}>
                  Nama Pemesan <span>*</span>
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Rina Kusuma"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="res-table" className={labelClass}>
                  Nomor Meja <span>*</span>
                </label>
                <select
                  id="res-table"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className={inputClass}
                >
                  <option value="01">Meja 01 (Indoor, 2 Orang)</option>
                  <option value="02">Meja 02 (Indoor, 4 Orang)</option>
                  <option value="03">Meja 03 (Indoor, 4 Orang)</option>
                  <option value="04">Meja 04 (Indoor Keluarga, 6 Orang)</option>
                  <option value="05">Meja 05 (Outdoor, 2 Orang)</option>
                  <option value="06">Meja 06 (Outdoor, 4 Orang)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="res-date" className={labelClass}>Tanggal</label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="res-time" className={labelClass}>Jam Kedatangan</label>
                <input
                  id="res-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="res-guests" className={labelClass}>Jumlah Tamu</label>
                <input
                  id="res-guests"
                  type="number"
                  min="1"
                  max="20"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="res-notes" className={labelClass}>Catatan Tambahan (Opsional)</label>
              <textarea
                id="res-notes"
                rows="2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Contoh: Butuh kursi bayi atau dekat stopkontak."
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors min-h-[48px] text-base disabled:opacity-60"
            >
              <Calendar className="w-5 h-5" />
              <span>{loading ? 'Menyimpan reservasi...' : 'Reservasi Meja Sekarang'}</span>
            </button>
            <p className="text-xs text-[#B9ADA4] text-center">
              Data reservasi tersimpan otomatis, lalu detail meja dikirim ke WhatsApp.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
