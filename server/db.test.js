import test from 'node:test'
import assert from 'node:assert'
import { createOrder, createReservation, createReview, listReviews, resetDbForTests } from './db.js'

test('createOrder requires customer name and items', () => {
  resetDbForTests(':memory:')
  assert.throws(() => {
    createOrder({ customerName: '', items: [{ name: 'Nasi', total: 20000 }] })
  }, /Nama pemesan wajib diisi/)

  assert.throws(() => {
    createOrder({ customerName: 'Budi', items: [] })
  }, /Item pesanan tidak boleh kosong/)

  const order = createOrder({
    customerName: 'Budi Santoso',
    items: [{ name: 'Nasi Goreng Bebek', qty: 1, total: 28000 }],
    total: 28000
  })
  assert.strictEqual(order.customerName, 'Budi Santoso')
  assert.strictEqual(order.total, 28000)
  assert.ok(Number.isInteger(order.id))
})

test('createReservation requires customer name and table number, blocks duplicate table', () => {
  resetDbForTests(':memory:')
  assert.throws(() => {
    createReservation({ customerName: '', tableNumber: '5' })
  }, /Nama pemesan wajib diisi/)

  assert.throws(() => {
    createReservation({ customerName: 'Siti', tableNumber: '' })
  }, /Nomor meja wajib diisi/)

  const resv = createReservation({
    customerName: 'Siti Rahma',
    tableNumber: '04',
    date: '2026-12-25',
    time: '19:00',
    guests: 4,
    notes: 'Dekat jendela'
  })
  assert.strictEqual(resv.customerName, 'Siti Rahma')
  assert.strictEqual(resv.tableNumber, '04')
  assert.ok(Number.isInteger(resv.id))

  assert.throws(() => {
    createReservation({
      customerName: 'Org Lain',
      tableNumber: '04',
      date: '2026-12-25',
      time: '19:30',
      guests: 2
    })
  }, /sudah dipesan pada jam 19:00/)
})

test('createReview requires name and comment, clamps rating', () => {
  resetDbForTests(':memory:')
  assert.throws(() => createReview({ customerName: '', rating: 5, comment: 'Mantap' }), /Nama pemesan wajib diisi/)
  assert.throws(() => createReview({ customerName: 'Budi', rating: 5, comment: '  ' }), /Komentar ulasan wajib diisi/)

  const review = createReview({ customerName: 'Budi', rating: 9, comment: 'Enak banget!' })
  assert.strictEqual(review.rating, 5)
  assert.strictEqual(review.customerName, 'Budi')
  assert.ok(Number.isInteger(review.id))

  const all = listReviews()
  assert.strictEqual(all.length, 1)
  assert.strictEqual(all[0].comment, 'Enak banget!')
})
