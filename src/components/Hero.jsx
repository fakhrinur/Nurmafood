import { Flame, Calendar, Utensils, ChevronRight } from 'lucide-react'
import menuData from '../data/menu.json'
import { rupiah } from '../data/site'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden flex">
      <img
        src="/hero-senja.webp"
        alt="Tampak depan Restoran Keluarga Nurma Food saat senja dengan papan nama menyala"
        className="absolute inset-0 w-full h-full object-cover object-[58%_center]"
        width="1672"
        height="941"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0908]/95 via-[#0B0908]/65 to-[#0B0908]/20" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-transparent to-[#0B0908]/50" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex flex-col justify-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end w-full">
          <div className="lg:col-span-7 glass rounded-[2rem] p-6 sm:p-10 hero-enter">
            <span className="inline-flex items-center gap-2 text-[#F4B183] text-xs font-bold uppercase tracking-[0.2em] mb-5">
              <Flame className="w-4 h-4" />
              Restoran Keluarga di Bekasi
            </span>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold text-[#F7EFE7] leading-[1.08]">
              Nasi Goreng Hangat, <span className="text-[#F4B183]">Senja</span> yang Tenang.
            </h1>
            <p className="text-[#F7EFE7]/80 text-sm sm:text-base mt-5 max-w-xl leading-relaxed">
              Datang untuk nasi goreng racikan rempah pilihan, tinggal untuk suasana hangat bersama keluarga. Pesan meja Anda atau racik porsi langsung dari halaman ini.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <a
                href="#reservasi"
                className="bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] px-6 py-3.5 rounded-full font-bold text-center transition-colors flex items-center justify-center gap-2 min-h-[48px]"
              >
                <Calendar className="w-5 h-5" />
                <span>Reservasi Meja</span>
              </a>
              <a
                href="#menu"
                className="border border-[#F4B183]/40 hover:bg-[#F4B183]/10 text-[#F7EFE7] px-6 py-3.5 rounded-full font-semibold text-center transition-colors flex items-center justify-center gap-2 min-h-[48px]"
              >
                <Utensils className="w-5 h-5 text-[#F4B183]" />
                <span>Racik Nasi Goreng</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end w-full sm:max-w-sm">
            <a
              href="#menu"
              className="glass-soft slow-drift rounded-3xl p-4 flex items-center gap-4 hover:border-[#F4B183]/40 transition-colors group"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-[#0B0908]">
                <img
                  src={menuData[0].image}
                  alt={menuData[0].alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  width="128"
                  height="128"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F4B183]">Menu Favorit</p>
                <p className="font-display font-bold text-lg text-[#F7EFE7] truncate">Nasi Goreng Bebek</p>
                <p className="text-sm font-semibold text-[#F4B183]">{rupiah(menuData[0].price)}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#F4B183] ml-auto shrink-0 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
