import { Clock, MapPin, MessageCircle } from 'lucide-react'
import { waLink, pesanTanya } from '../data/site'

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#070605] text-[#B9ADA4] py-16 border-t border-[#F4B183]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <span className="font-display font-bold text-2xl text-[#F7EFE7]">
            Nurma <span className="text-[#F4B183]">Food</span>
          </span>
          <p className="text-sm leading-relaxed">
            Restoran keluarga spesialis nasi goreng lezat dan berkualitas di Bekasi. Suasana hangat untuk kebersamaan Anda.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-bold text-lg text-[#F7EFE7]">Jam Buka</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F4B183]" />
              <span>Senin - Jumat: 10.00 - 22.00 WIB</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F4B183]" />
              <span>Sabtu - Minggu: 09.00 - 23.00 WIB</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-bold text-lg text-[#F7EFE7]">Lokasi & Kontak</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F4B183] shrink-0 mt-0.5" />
              <span>Bekasi (detail alamat via WhatsApp)</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#F4B183] shrink-0" />
              <a href={waLink(pesanTanya)} target="_blank" rel="noopener noreferrer" className="hover:text-[#F4B183] transition-colors">
                WhatsApp: 0812-3456-7890
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 mt-10 border-t border-[#F4B183]/10 text-center text-xs text-[#B9ADA4]">
        <p>&copy; 2026 Nurma Food Bekasi. Seluruh hak cipta dilindungi.</p>
      </div>
    </footer>
  )
}
