import { Utensils, MessageCircle, Phone } from 'lucide-react'

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#151110] border-y border-[#F4B183]/10 py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative">
          <div className="rounded-[2rem] overflow-hidden border border-[#F4B183]/20 relative">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80&fm=webp"
              alt="Suasana ruang makan restoran Nurma Food"
              className="w-full h-[420px] object-cover"
              width="900"
              height="420"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908]/80 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute bottom-4 left-4 glass-soft rounded-2xl px-4 py-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F4B183]">Ruang Makan</p>
              <p className="text-sm font-semibold text-[#F7EFE7]">Hangat untuk keluarga</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[#F4B183] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              <Utensils className="w-4 h-4" /> Mengapa Nurma Food?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7EFE7]">
              Kenyamanan dan Rasa yang Konsisten
            </h2>
          </div>
          <p className="text-[#B9ADA4] leading-relaxed">
            Kami mengutamakan kualitas bahan baku dan kenyamanan bersantap untuk seluruh anggota keluarga di Bekasi.
          </p>

          <div className="space-y-5 pt-2">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#5B0E16] text-[#F4B183] flex items-center justify-center shrink-0">
                <Utensils className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-[#F7EFE7] mb-1">Bahan Segar & Berkualitas</h3>
                <p className="text-sm text-[#B9ADA4]">Setiap porsi nasi goreng dimasak segar menggunakan bahan pilihan terbaik.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#5B0E16] text-[#F4B183] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-[#F7EFE7] mb-1">Suasana Keluarga Ramah</h3>
                <p className="text-sm text-[#B9ADA4]">Ruangan luas, bersih, dan nyaman untuk kumpul bersama keluarga dan kerabat.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#5B0E16] text-[#F4B183] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-[#F7EFE7] mb-1">Pemesanan Mudah via WhatsApp</h3>
                <p className="text-sm text-[#B9ADA4]">Reservasi meja atau pesan antar cukup dengan satu klik ke nomor WhatsApp kami.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
