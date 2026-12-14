// Creates sample orders for the admin dashboard so the charts have something to show.
// A small seeded random generator keeps the sample data the same every time.
const NAMES = ['Asha Reddy', 'Kiran Kumar', 'Meena Sharma', 'Ravi Teja', 'Sneha Rao', 'Arjun Varma', 'Lakshmi Devi', 'Suresh Babu', 'Priya Nair', 'Vikram Singh']
const AREAS = ['Banjara Hills', 'Madhapur', 'Kukatpally', 'Gachibowli', 'Secunderabad', 'Ameerpet']
const COUPONS = [{ code: 'FRESH10', pct: 10, cap: 100, min: 300 }, { code: 'SAVE50', flat: 50, min: 500 }, { code: 'PURE20', pct: 20, cap: 200, min: 800 }]
const STEPS = ['Placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered']

export function makeSampleOrders(products) {
  let seed = 7
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 }
  const orders = []
  for (let i = 0; i < 16; i++) {
    const daysAgo = Math.floor(i / 2.4)
    const date = new Date(Date.now() - daysAgo * 86400000 - Math.floor(rnd() * 8) * 3600000)
    const count = 1 + Math.floor(rnd() * 4)
    const items = []
    for (let k = 0; k < count; k++) {
      const p = products[Math.floor(rnd() * products.length)]
      if (items.some((x) => x.id === p.id)) continue
      const price = Math.round(p.price - (p.price * p.discount) / 100)
      items.push({ id: p.id, name: p.name, weight: p.weight, qty: 1 + Math.floor(rnd() * 3), price, cost: Math.round(p.price * 0.7) })
    }
    const subtotal = items.reduce((s, x) => s + x.price * x.qty, 0)
    const coupon = COUPONS.find((c) => subtotal >= c.min && rnd() > 0.5)
    const discount = coupon ? Math.min(coupon.flat || Math.round((subtotal * coupon.pct) / 100), coupon.cap || coupon.flat) : 0
    const name = NAMES[i % NAMES.length]
    // older orders are further along their journey
    const reached = daysAgo >= 3 ? 4 : daysAgo >= 1 ? 2 + Math.floor(rnd() * 3) : Math.floor(rnd() * 3)
    const status = i === 5 ? 'Cancelled' : STEPS[Math.min(reached, 4)]
    const history = STEPS.slice(0, status === 'Cancelled' ? 1 : reached + 1).map((s, n) => ({ status: s, at: new Date(date.getTime() + n * 5 * 3600000).toISOString() }))
    if (status === 'Cancelled') history.push({ status: 'Cancelled', at: new Date(date.getTime() + 3600000).toISOString() })
    orders.push({
      id: 'PB' + (900 + i),
      date: date.toISOString(),
      customer: { name, email: name.split(' ')[0].toLowerCase() + '@example.com' },
      address: `${10 + Math.floor(rnd() * 80)}, ${AREAS[i % AREAS.length]}, Hyderabad`,
      items, subtotal, discount, coupon: coupon ? coupon.code : '', total: subtotal - discount,
      cost: items.reduce((s, x) => s + x.cost * x.qty, 0), status, history,
    })
  }
  return orders
}
