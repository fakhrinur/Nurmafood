import { Calendar, Phone } from 'lucide-react'
import { waLink, pesanTanya } from '../data/site'

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-[#5B0E16] border-y border-[#F4B183]/20 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(244,177,131,0.18),transparent_50%)]" aria-hidden="true" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7EFE7]">
          Siap Menikmati Nasi Goreng Lezat di Bekasi?
        </h2>
        <p className="text-[#F7EFE7]/75 max-w-xl mx-auto text-sm sm:text-base">
          Pesan meja sekarang atau tanyakan menu favorit Anda langsung melalui WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-3">
          <a
            href="#reservasi"
            className="bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] px-8 py-4 rounded-full font-bold transition-colors flex items-center justify-center gap-2 min-h-[48px]"
          >
            <Calendar className="w-5 h-5" />
            <span>Reservasi Meja</span>
          </a>
          <a
            href={waLink(pesanTanya)}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#F4B183]/40 hover:bg-[#F4B183]/10 text-[#F7EFE7] px-8 py-4 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 min-h-[48px]"
          >
            <Phone className="w-5 h-5" />
            <span>Tanya Menu & Promo</span>
          </a>
        </div>
      </div>
    </section>
  )
}
