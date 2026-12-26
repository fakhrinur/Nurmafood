// Data dummy untuk portofolio. Ganti dengan nomor asli sebelum publikasi.
export const WHATSAPP_NUMBER = '6281234567890'

export const BASE_PRICE = 20000

export const rupiah = (value) => `Rp ${value.toLocaleString('id-ID')}`

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const pesanReservasi =
  'Halo Nurma Food, saya mau reservasi tempat. Mohon info ketersediaan meja.'

export const pesanTanya =
  'Halo Nurma Food, saya mau tanya menu dan promo hari ini.'

export const pesanMenu = (namaMenu) =>
  `Halo Nurma Food, saya mau pesan ${namaMenu}. Mohon info cara pemesanan dan total harganya.`

export const buildOrderMessage = (order, customerName = '') => {
  const lines = ['Halo Nurma Food, saya mau pesan:', '']
  if (customerName?.trim()) {
    lines.push(`Atas nama: ${customerName.trim()}`, '')
  }
  order.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name} x${item.qty}`)
    if (item.spice) {
      lines.push(`   Pedas: ${item.spice}`)
    }
    if (item.extras?.length) {
      item.extras.forEach((extra) => lines.push(`   + ${extra.name} (+${rupiah(extra.price)})`))
    }
    lines.push(`   Subtotal: ${rupiah(item.total)}`)
  })
  const grandTotal = order.reduce((sum, item) => sum + item.total, 0)
  lines.push('', `Total: ${rupiah(grandTotal)}`, 'Terima kasih.')
  return lines.join('\n')
}

export const buildReservationMessage = ({ customerName, tableNumber, date, time, guests, notes }) => {
  const lines = [
    'Halo Nurma Food, saya mau reservasi meja:',
    '',
    `Atas nama: ${customerName}`,
    `Nomor meja: ${tableNumber}`,
    `Tanggal: ${date}`,
    `Jam: ${time}`,
    `Jumlah tamu: ${guests} orang`,
  ]
  if (notes?.trim()) lines.push(`Catatan: ${notes.trim()}`)
  lines.push('', 'Terima kasih.')
  return lines.join('\n')
}
