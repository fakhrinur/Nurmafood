import { Calendar, ChevronRight } from 'lucide-react'
import newsData from '../data/news.json'
import { waLink, pesanTanya } from '../data/site'

export default function PromoSection() {
  return (
    <section id="news" className="bg-[#0B0908] py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[#F4B183] text-xs font-bold uppercase tracking-[0.2em] mb-3">
              <Calendar className="w-4 h-4" /> Informasi Terbaru
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7EFE7]">
              Promo & Berita
            </h2>
            <p className="text-[#B9ADA4] mt-3 text-sm sm:text-base">
              Info promo awal pekan dan akhir pekan, langsung tanyakan lewat WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsData.map((news) => (
            <div key={news.id} className="bg-[#151110] border border-[#F4B183]/15 hover:border-[#F4B183]/40 rounded-3xl overflow-hidden flex flex-col justify-between transition-colors">
              <div>
                <div className="relative h-44 overflow-hidden bg-[#0B0908]">
                  <img src={news.image} alt={news.alt} className="w-full h-full object-cover" width="400" height="176" loading="lazy" />
                  <span className="absolute top-3 right-3 bg-[#5B0E16] text-[#F4B183] font-semibold text-xs px-2.5 py-1 rounded-full border border-[#F4B183]/25">
                    {news.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg text-[#F7EFE7] mb-2">{news.title}</h3>
                  <p className="text-sm text-[#B9ADA4]">{news.body}</p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <a
                  href={waLink(pesanTanya)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#F4B183] hover:text-[#FFD3A8] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Info selengkapnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
