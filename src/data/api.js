const request = async (url, options) => {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.error || 'Terjadi kesalahan pada server')
  }
  return data
}

export const saveOrder = (payload) =>
  request('/api/orders', { method: 'POST', body: JSON.stringify(payload) })

export const saveReservation = (payload) =>
  request('/api/reservations', { method: 'POST', body: JSON.stringify(payload) })

export const saveReview = (payload) =>
  request('/api/reviews', { method: 'POST', body: JSON.stringify(payload) })

export const getReviews = () =>
  request('/api/reviews', { method: 'GET' })
