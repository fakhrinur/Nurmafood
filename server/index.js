import express from 'express'
import cors from 'cors'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  initDb,
  createOrder, listOrders,
  createReservation, listReservations,
  createReview, listReviews
} from './db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 8787

app.use(cors())
app.use(express.json())

// Init DB tables on start
initDb().catch((err) => console.error('Database init error:', err))

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() })
})

// Orders
app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, items, total } = req.body
    const order = await createOrder({ customerName, items, total })
    res.json({ success: true, order })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

app.get('/api/orders', async (req, res) => {
  try {
    const orders = await listOrders()
    res.json({ success: true, orders })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// Reservations
app.post('/api/reservations', async (req, res) => {
  try {
    const { customerName, tableNumber, date, time, guests, notes } = req.body
    const reservation = await createReservation({ customerName, tableNumber, date, time, guests, notes })
    res.json({ success: true, reservation })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

app.get('/api/reservations', async (req, res) => {
  try {
    const reservations = await listReservations()
    res.json({ success: true, reservations })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// Reviews
app.post('/api/reviews', async (req, res) => {
  try {
    const { customerName, rating, comment } = req.body
    const review = await createReview({ customerName, rating, comment })
    res.json({ success: true, review })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await listReviews()
    res.json({ success: true, reviews })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// Serve dist if built
const distPath = path.resolve(__dirname, '../dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Nurma Food API running on http://localhost:${PORT}`)
})
