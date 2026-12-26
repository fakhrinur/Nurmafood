import fs from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'

let db = null

function getDb() {
  if (db) return db
  const dbPath = process.env.DB_PATH || path.resolve('data_db', 'nurma.db')
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true })
  }
  db = new DatabaseSync(dbPath)
  db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      items_json TEXT NOT NULL,
      total INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      table_number TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      guests INTEGER NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'CONFIRMED',
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `)
  return db
}

export function resetDbForTests(dbPath = ':memory:') {
  if (db) {
    try { db.close() } catch { /* ignore */ }
  }
  db = null
  process.env.DB_PATH = dbPath
  return getDb()
}

export function createOrder({ customerName, items, total }) {
  if (!customerName || !customerName.trim()) {
    throw new Error('Nama pemesan wajib diisi')
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Item pesanan tidak boleh kosong')
  }
  const createdAt = new Date().toISOString()
  const result = getDb().prepare(`
    INSERT INTO orders (customer_name, items_json, total, status, created_at)
    VALUES (?, ?, ?, 'PENDING', ?)
  `).run(customerName.trim(), JSON.stringify(items), Number(total) || 0, createdAt)
  return {
    id: Number(result.lastInsertRowid),
    customerName: customerName.trim(),
    items,
    total: Number(total) || 0,
    status: 'PENDING',
    createdAt,
  }
}

export function listOrders() {
  return getDb().prepare('SELECT * FROM orders ORDER BY id DESC').all().map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    items: JSON.parse(row.items_json),
    total: row.total,
    status: row.status,
    createdAt: row.created_at,
  }))
}

function timeToMinutes(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return 0
  const [h, m] = timeStr.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}

export function createReservation({ customerName, tableNumber, date, time, guests, notes }) {
  if (!customerName || !customerName.trim()) {
    throw new Error('Nama pemesan wajib diisi')
  }
  if (!tableNumber || !String(tableNumber).trim()) {
    throw new Error('Nomor meja wajib diisi')
  }
  const createdAt = new Date().toISOString()
  const finalDate = date || new Date().toISOString().split('T')[0]
  const finalTime = time || '19:00'
  const finalGuests = Number(guests) || 2
  const finalNotes = notes || ''

  const newMin = timeToMinutes(finalTime)
  const existing = getDb().prepare(`
    SELECT time FROM reservations
    WHERE table_number = ? AND date = ?
  `).all(String(tableNumber).trim(), finalDate)

  for (const row of existing) {
    const existingMin = timeToMinutes(row.time)
    if (Math.abs(existingMin - newMin) < 120) {
      throw new Error(`Meja ${tableNumber} sudah dipesan pada jam ${row.time} (rentang waktu minimal 2 jam)`)
    }
  }

  const result = getDb().prepare(`
    INSERT INTO reservations (customer_name, table_number, date, time, guests, notes, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 'CONFIRMED', ?)
  `).run(
    customerName.trim(),
    String(tableNumber).trim(),
    finalDate,
    finalTime,
    finalGuests,
    finalNotes,
    createdAt,
  )
  return {
    id: Number(result.lastInsertRowid),
    customerName: customerName.trim(),
    tableNumber: String(tableNumber).trim(),
    date: finalDate,
    time: finalTime,
    guests: finalGuests,
    notes: finalNotes,
    status: 'CONFIRMED',
    createdAt,
  }
}

export function listReservations() {
  return getDb().prepare('SELECT * FROM reservations ORDER BY id DESC').all().map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    tableNumber: row.table_number,
    date: row.date,
    time: row.time,
    guests: row.guests,
    notes: row.notes,
    status: row.status,
    createdAt: row.created_at,
  }))
}

export function createReview({ customerName, rating, comment }) {
  if (!customerName || !customerName.trim()) {
    throw new Error('Nama pemesan wajib diisi')
  }
  if (!comment || !comment.trim()) {
    throw new Error('Komentar ulasan wajib diisi')
  }
  const r = Math.min(5, Math.max(1, Number(rating) || 5))
  const createdAt = new Date().toISOString()
  const result = getDb().prepare(`
    INSERT INTO reviews (customer_name, rating, comment, created_at)
    VALUES (?, ?, ?, ?)
  `).run(customerName.trim(), r, comment.trim(), createdAt)
  return {
    id: Number(result.lastInsertRowid),
    customerName: customerName.trim(),
    rating: r,
    comment: comment.trim(),
    createdAt,
  }
}

export function listReviews() {
  return getDb().prepare('SELECT * FROM reviews ORDER BY id DESC').all().map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
  }))
}
