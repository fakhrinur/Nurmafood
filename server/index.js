import express from 'express'
import cors from 'cors'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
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

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() })
})

// Orders
app.post('/api/orders', (req, res) => {
  try {
    const { customerName, items, total } = req.body
    const order = createOrder({ customerName, items, total })
    res.json({ success: true, order })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

app.get('/api/orders', (req, res) => {
  try {
    const orders = listOrders()
    res.json({ success: true, orders })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// Reservations
app.post('/api/reservations', (req, res) => {
  try {
    const { customerName, tableNumber, date, time, guests, notes } = req.body
    const reservation = createReservation({ customerName, tableNumber, date, time, guests, notes })
    res.json({ success: true, reservation })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

app.get('/api/reservations', (req, res) => {
  try {
    const reservations = listReservations()
    res.json({ success: true, reservations })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// Reviews
app.post('/api/reviews', (req, res) => {
  try {
    const { customerName, rating, comment } = req.body
    const review = createReview({ customerName, rating, comment })
    res.json({ success: true, review })
  } catch (err) {
    res.status(400).json({ success: false, error: err.message })
  }
})

app.get('/api/reviews', (req, res) => {
  try {
    const reviews = listReviews()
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
