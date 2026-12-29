import pg from 'pg'

const { Pool } = pg

let pool = null

function getPool() {
  if (pool) return pool

  const connectionString =
    process.env.DATABASE_URL ||
    'postgres://postgres:postgres@localhost:5432/nurma_food'

  pool = new Pool({
    connectionString,
    ssl: process.env.DB_SSL === 'true'
      ? { rejectUnauthorized: false }
      : false
  })

  return pool
}

export async function initDb() {
  const p = getPool()
  await p.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      items_json TEXT NOT NULL,
      total INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'PENDING',
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reservations (
      id SERIAL PRIMARY KEY,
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
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `)
}

export async function createOrder({ customerName, items, total }) {
  if (!customerName || !customerName.trim()) {
    throw new Error('Nama pemesan wajib diisi')
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Item pesanan tidak boleh kosong')
  }
  const createdAt = new Date().toISOString()
  const p = getPool()
  const res = await p.query(
    `INSERT INTO orders (customer_name, items_json, total, status, created_at)
     VALUES ($1, $2, $3, 'PENDING', $4) RETURNING id`,
    [customerName.trim(), JSON.stringify(items), Number(total) || 0, createdAt]
  )
  return {
    id: res.rows[0].id,
    customerName: customerName.trim(),
    items,
    total: Number(total) || 0,
    status: 'PENDING',
    createdAt,
  }
}

export async function listOrders() {
  const p = getPool()
  const res = await p.query('SELECT * FROM orders ORDER BY id DESC')
  return res.rows.map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    items: typeof row.items_json === 'string' ? JSON.parse(row.items_json) : row.items_json,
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

export async function createReservation({ customerName, tableNumber, date, time, guests, notes }) {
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
  const p = getPool()
  const existingRes = await p.query(
    'SELECT time FROM reservations WHERE table_number = $1 AND date = $2',
    [String(tableNumber).trim(), finalDate]
  )

  for (const row of existingRes.rows) {
    const existingMin = timeToMinutes(row.time)
    if (Math.abs(existingMin - newMin) < 120) {
      throw new Error(`Meja ${tableNumber} sudah dipesan pada jam ${row.time} (rentang waktu minimal 2 jam)`)
    }
  }

  const res = await p.query(
    `INSERT INTO reservations (customer_name, table_number, date, time, guests, notes, status, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, 'CONFIRMED', $7) RETURNING id`,
    [
      customerName.trim(),
      String(tableNumber).trim(),
      finalDate,
      finalTime,
      finalGuests,
      finalNotes,
      createdAt,
    ]
  )
  return {
    id: res.rows[0].id,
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

export async function listReservations() {
  const p = getPool()
  const res = await p.query('SELECT * FROM reservations ORDER BY id DESC')
  return res.rows.map((row) => ({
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

export async function createReview({ customerName, rating, comment }) {
  if (!customerName || !customerName.trim()) {
    throw new Error('Nama pemesan wajib diisi')
  }
  if (!comment || !comment.trim()) {
    throw new Error('Komentar ulasan wajib diisi')
  }
  const r = Math.min(5, Math.max(1, Number(rating) || 5))
  const createdAt = new Date().toISOString()
  const p = getPool()
  const res = await p.query(
    `INSERT INTO reviews (customer_name, rating, comment, created_at)
     VALUES ($1, $2, $3, $4) RETURNING id`,
    [customerName.trim(), r, comment.trim(), createdAt]
  )
  return {
    id: res.rows[0].id,
    customerName: customerName.trim(),
    rating: r,
    comment: comment.trim(),
    createdAt,
  }
}

export async function listReviews() {
  const p = getPool()
  const res = await p.query('SELECT * FROM reviews ORDER BY id DESC')
  return res.rows.map((row) => ({
    id: row.id,
    customerName: row.customer_name,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
  }))
}
