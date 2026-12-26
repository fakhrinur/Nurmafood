import { Sparkles, Flame, MessageCircle, ChevronRight } from 'lucide-react'
import menuData from '../data/menu.json'
import { waLink, pesanMenu, rupiah, BASE_PRICE } from '../data/site'

export default function MenuSection({ onOpenBuilder }) {
  return (
    <section id="menu" className="relative bg-[#0B0908] py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[#F4B183] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              <Sparkles className="w-4 h-4" /> Pilihan Terbaik
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7EFE7]">
              Nasi Goreng Populer
            </h2>
            <p className="text-[#B9ADA4] mt-3 text-sm sm:text-base">
              Empat varian andalan yang siap diracik porsi, level pedas, dan topping-nya sesuai selera Anda.
            </p>
          </div>
          <p className="md:hidden text-xs text-[#B9ADA4]">Geser ke samping untuk melihat menu lain.</p>
          <a
            href="#reservasi"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-[#F4B183] hover:text-[#FFD3A8] transition-colors"
          >
            <span>Pesan tempat dulu</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory no-scrollbar">
          {menuData.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] md:min-w-0 bg-[#151110] border border-[#F4B183]/15 hover:border-[#F4B183]/45 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 snap-start flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#0B0908]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    width="400"
                    height="208"
                    loading="lazy"
                  />
                  <span className="absolute top-3 right-3 bg-[#0B0908]/80 backdrop-blur text-[#F4B183] font-semibold text-xs px-3 py-1 rounded-full border border-[#F4B183]/20">
                    {item.name.replace('Nasi Goreng ', '')}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-xl text-[#F7EFE7] mb-2">{item.name}</h3>
                  <p className="text-sm text-[#B9ADA4] mb-4 line-clamp-2">{item.description}</p>
                  <p className="text-lg font-bold text-[#F4B183]">{rupiah(item.price)}</p>
                </div>
              </div>
              <div className="p-5 pt-0 space-y-2">
                <button
                  type="button"
                  onClick={() => onOpenBuilder(item)}
                  className="w-full bg-[#F4B183] hover:bg-[#FFD3A8] text-[#0B0908] font-bold py-2.5 px-4 rounded-full text-sm transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Racik & Pesan</span>
                </button>
                <a
                  href={waLink(pesanMenu(item.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-[#F4B183]/25 hover:bg-[#F4B183]/10 text-[#F4B183] font-semibold py-2.5 px-4 rounded-full text-xs transition-colors flex items-center justify-center gap-2 min-h-[40px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tanya via WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-gradient-to-r from-[#5B0E16] to-[#3D080D] border border-[#F4B183]/20 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#F4B183]/15 text-[#F4B183] flex items-center justify-center shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-[#F7EFE7] text-sm">Harga dasar mulai {rupiah(BASE_PRICE)}</p>
              <p className="text-xs text-[#F7EFE7]/70">Racik porsi, level pedas, dan topping, lalu simpan pesanan atau kirim ke WhatsApp.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenBuilder(menuData[0])}
            className="text-sm font-bold text-[#F4B183] hover:text-[#FFD3A8] inline-flex items-center gap-1 shrink-0 transition-colors"
          >
            <span>Mulai racik sekarang</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
