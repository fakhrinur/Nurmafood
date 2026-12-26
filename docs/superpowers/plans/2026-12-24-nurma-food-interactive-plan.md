# Nurma Food Interactive Feature Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan fitur interaktif racik nasi goreng (pilih porsi, level pedas, topping tambahan, keranjang belanja, dan tiket pesanan WhatsApp otomatis) pada landing page Nurma Food tanpa merusak tema Krem & Oranye (`DESIGN.md`).

**Architecture:** Single-page React app di `src/App.jsx` dengan state manajemen lokal untuk keranjang, modal builder menu, dan ringkasan pesanan.

**Tech Stack:** React 19, Tailwind CSS v4, Lucide React.

**Spec:** `D:\Landing_Page\docs\PRD.md` dan `DESIGN.md`.

## Global Constraints
- Lebar responsif 360px hingga 1440px tanpa *horizontal scroll*.
- Kontras warna WCAG AA minimal 4.5:1 untuk teks utama dan tombol oranye (`#C24A28`).
- Atribut `alt` pada gambar dan fokus keyboard (`:focus-visible`).
- Tidak ada em dash (`—`).

## Review Focus
1. State keranjang kosong saat tombol pesan diklik menampilkan peringatan yang jelas.
2. Penjumlahan harga topping dan porsi akurat tanpa float error.
3. Tombol WhatsApp menghasilkan format teks rapi dengan rincian topping.
4. Drawer keranjang mudah ditutup dengan tombol Escape atau klik luar.
5. Tampilan mobile tidak pecah saat modal builder aktif.

---

### Task 1: Toppings and Cart Data Structure

**Files:**
- Create: `D:\Landing_Page\src\data\toppings.json`
- Modify: `D:\Landing_Page\src\data\site.js`

**Interfaces:**
- Produces: `toppings.json` (array of topping items), `buildOrderMessage` helper function in `site.js`.

- [ ] **Step 1: Write `src/data/toppings.json` with dummy topping options and prices.**
- [ ] **Step 2: Update `src/data/site.js` to include `buildOrderMessage(order)` generator.**
- [ ] **Step 3: Run build check to verify syntax.**

```bash
npm run build
```
- Expected: PASS

- [ ] **Step 4: Commit changes.**

---

### Task 2: Interactive Menu Builder & Cart State in `App.jsx`

**Files:**
- Modify: `D:\Landing_Page\src\App.jsx`

**Interfaces:**
- Consumes: `toppings.json`, `buildOrderMessage` from `site.js`.
- Produces: Interactive modal for customizing menu item (spice level, toppings, quantity) and floating cart drawer.

- [ ] **Step 1: Add cart and activeModal state to `App.jsx`.**
- [ ] **Step 2: Render interactive order modal when a menu card is clicked.**
- [ ] **Step 3: Render floating cart bar at bottom of screen when items are added.**
- [ ] **Step 4: Run build check.**

```bash
npm run build
```
- Expected: PASS

- [ ] **Step 5: Commit changes.**

---

### Task 3: Verification & Polish

**Files:**
- Modify: `verify.mjs`

**Interfaces:**
- Produces: Updated verification script for interactive elements.

- [ ] **Step 1: Update `verify.mjs` to test cart modal interaction.**
- [ ] **Step 2: Run verification script.**

```bash
node verify.mjs
```
- Expected: PASS (exit code 0)

- [ ] **Step 3: Final commit.**
