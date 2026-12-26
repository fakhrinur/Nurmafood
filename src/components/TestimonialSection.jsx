import { Star, MessageCircle, User } from 'lucide-react'
import testimonialData from '../data/testimonial.json'

export default function TestimonialSection({ reviews = [] }) {
  return (
    <section className="bg-[#0B0908] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 text-[#F4B183] text-xs font-bold uppercase tracking-[0.2em] mb-3">
            <MessageCircle className="w-4 h-4" /> Ulasan Pelanggan
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7EFE7]">
            Kata Mereka Tentang Kami
          </h2>
        </div>

        <div className="max-w-3xl bg-[#151110] border border-[#F4B183]/15 p-8 sm:p-10 rounded-[2rem] relative">
          <span className="inline-block bg-[#5B0E16] text-[#F4B183] text-xs font-semibold px-3 py-1 rounded-full mb-6">
            {testimonialData.label}
          </span>
          <blockquote className="font-display italic text-xl sm:text-2xl text-[#F7EFE7] mb-7 leading-relaxed">
            "{testimonialData.quote}"
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#F4B183]/40 shrink-0">
              <img
                src={testimonialData.image}
                alt={testimonialData.alt}
                className="w-full h-full object-cover"
                width="56"
                height="56"
                loading="lazy"
              />
            </div>
            <div>
              <p className="font-bold text-[#F7EFE7]">{testimonialData.name}</p>
              <p className="text-xs text-[#B9ADA4] mt-0.5">{testimonialData.role}</p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-2xl font-bold text-[#F7EFE7] mb-5">Ulasan Pelanggan Terbaru</h3>
          {reviews.length === 0 ? (
            <p className="text-sm text-[#B9ADA4] bg-[#151110] border border-[#F4B183]/15 rounded-2xl p-6">
              Belum ada ulasan. Pesan sekarang lalu bagikan pengalaman Anda setelah pesanan tersimpan.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {reviews.map((review) => (
                <article key={review.id} className="bg-[#151110] border border-[#F4B183]/15 hover:border-[#F4B183]/40 rounded-3xl p-6 flex flex-col gap-3 transition-colors">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[#5B0E16] text-[#F4B183] flex items-center justify-center shrink-0">
                        <User className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="font-bold text-[#F7EFE7] text-sm truncate">{review.customerName}</p>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0" aria-label={`Rating ${review.rating} dari 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${n <= review.rating ? 'fill-[#F4B183] text-[#F4B183]' : 'text-[#B9ADA4]/30'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#B9ADA4] leading-relaxed">"{review.comment}"</p>
                  <p className="text-xs text-[#B9ADA4]/70 mt-auto">
                    {new Date(review.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
