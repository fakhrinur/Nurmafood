# Product Requirements Document (PRD): Landing Page Restoran Nurma Food (Nasi Goreng)

## 1. Ringkasan & Tujuan
Landing page satu halaman (single-page) responsif mobile-first untuk restoran **Nurma Food** (spesialis Nasi Goreng, lokasi di Bekasi). Tujuan utama memperkenalkan restoran, memamerkan menu andalan, dan mengarahkan pengunjung melakukan reservasi atau pesan via WhatsApp (`0896xxxx`).

## 2. Ruang Lingkup & Batasan
- **Dalam Lingkup:** Navbar sticky, hero section, menu populer (4 kartu), keunggulan restoran, testimoni, banner CTA, bagian berita/promo opsional, dan footer.
- **Di Luar Lingkup:** Sistem pembayaran, login member, backend pemesanan, dan CMS dinamis.

## 3. Struktur Halaman
1. **Navbar:** Sticky, logo, menu tautan (Home/Menu/Tentang/Kontak), tombol CTA WhatsApp.
2. **Hero:** Judul besar dengan kata beraksen, subteks, dua tombol aksi, foto piring dalam lingkaran, dan kartu menu beserta harga.
3. **Menu Populer:** 4 kartu menu (foto, nama, harga placeholder, tombol pesan), carousel geser di mobile.
4. **Keunggulan:** Foto hidangan dan 3 poin keunggulan berikon.
5. **Testimoni:** Foto, kutipan ulasan, dan nama pelanggan (placeholder berlabel).
6. **Banner CTA:** Ajakan bertindak dengan dua tombol utama.
7. **Berita/Promo (Opsional):** 4 kartu berita/promo kuliner.
8. **Footer:** Alamat, jam buka, tautan cepat, dan media sosial.

## 4. Persyaratan Non-Fungsional
- Tampilan benar di rentang 360px hingga 1440px tanpa *horizontal scroll*.
- Kontras warna teks memenuhi minimal rasio 4.5:1 (terutama tombol oranye).
- Atribut `alt` pada semua gambar, fokus keyboard (`:focus-visible`) terlihat.
- Performa target Lighthouse 90+.
