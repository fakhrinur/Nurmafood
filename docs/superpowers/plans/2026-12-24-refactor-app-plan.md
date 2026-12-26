# Pecah App.jsx Implementation Plan

**Goal:** Pecah `src/App.jsx` yang menumpuk menjadi beberapa modul komponen terfokus di `src/components/` dan `src/hooks/` untuk menjaga kode tetap bersih, modular, dan mudah dipelihara.
**Architecture:** Pisahkan Floating Nav, Hero, Menu Populer, About, Reservation Section, Testimoni, Promo, Footer, Cart Drawer, dan Builder Modal ke file terpisah.
**Tech Stack:** React 19, Vite 8, Tailwind v4, Lucide Icons.

## Tasks

### Task 1: Buat Direktori & Komponen UI Terpisah (`src/components/`)
- `src/components/Navbar.jsx`
- `src/components/Hero.jsx`
- `src/components/MenuSection.jsx`
- `src/components/AboutSection.jsx`
- `src/components/ReservationSection.jsx`
- `src/components/TestimonialSection.jsx`
- `src/components/PromoSection.jsx`
- `src/components/Footer.jsx`
- `src/components/CartDrawer.jsx`
- `src/components/BuilderModal.jsx`

### Task 2: Hubungkan di `src/App.jsx` & Verifikasi Build
- Impor semua komponen ke `src/App.jsx`.
- Jalankan `npm run build` dan `node verify.mjs`.
