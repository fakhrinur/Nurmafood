# Backend Orders + Reservasi Meja Implementation Plan

**Goal:** Tambahkan backend Express + SQLite untuk simpan pesanan (atas nama pemesan) dan reservasi meja (termasuk nomor meja), terhubung dari UI landing page Nurma Food.
**Architecture:** Express REST API di `server/` menggunakan SQLite (`better-sqlite3`), fallback JSON file bila native module gagal; frontend React memanggil API via Vite proxy `/api`.
**Tech Stack:** React 19, Vite 8, Tailwind v4, Express 5, better-sqlite3, Node 24 built-in `node:sqlite` (bila tersedia).

## Global Constraints
- Mobile responsive 360-1440px, no overflow, WCAG AA, no em dash.
- Nama pemesan wajib diisi sebelum simpan pesanan/reservasi.
- Nomor meja ditanyakan (diisi pemesan) saat reservasi.
- Nomor WhatsApp tetap dummy `6281234567890`.

## Tasks

### Task 1: Database layer (`server/db.js`)
- Create `server/db.js`: gunakan `node:sqlite` (`DatabaseSync`) agar tanpa dependency native compile; tabel `orders` (id, customer_name, items_json, total, created_at) dan `reservations` (id, customer_name, table_number, date, time, guests, notes, created_at).
- Functions: `createOrder({customerName, items, total})`, `listOrders()`, `createReservation({customerName, tableNumber, date, time, guests, notes})`, `listReservations()`.
- Test via `node --test server/db.test.js` (RED→GREEN).

### Task 2: REST API (`server/index.js`)
- Endpoints: `POST /api/orders`, `GET /api/orders`, `POST /api/reservations`, `GET /api/reservations`, `GET /api/health`.
- Validasi: nama wajib, items non-empty, nomor meja wajib untuk reservasi.
- Serve `dist/` static bila ada. Port 8787. Vite proxy `/api` → `http://127.0.0.1:8787`.
- Test with node test + curl.

### Task 3: Frontend integration (`src/App.jsx`, `src/data/site.js`, `src/index.css`)
- Field "Nama Pemesan" di BuilderModal dan CartDrawer sebelum "Pesan via WhatsApp" / "Simpan Pesanan".
- "Simpan Pesanan" POST `/api/orders`; "Pesan via WhatsApp" tetap buka link WA dan juga simpan.
- Section "Reservasi Meja": form nama, nomor meja, tanggal, jam, jumlah tamu, catatan; tombol simpan reservasi (POST `/api/reservations`) dan kirim ke WhatsApp dengan detail meja.
- Toast sukses/gagal yang jelas.

### Task 4: Verification
- `npm run build`, `npm test`, start server + preview, Playwright test simpan pesanan & reservasi.
