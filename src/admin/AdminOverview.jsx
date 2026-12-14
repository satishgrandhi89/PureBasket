import { useOrders, money, formatDate, ORDER_STEPS } from '../context/OrdersContext.jsx'

// Business summary: orders, revenue, profit, daily chart, status counts and best sellers.
export default function AdminOverview() {
  const { orders } = useOrders()

  // Cancelled orders do not count as sales.
  const sales = orders.filter((o) => o.status !== 'Cancelled')
  const revenue = sales.reduce((sum, o) => sum + o.total, 0)
  const costTotal = sales.reduce((sum, o) => sum + o.cost, 0)
  const profit = revenue - costTotal
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0
  const avgOrder = sales.length > 0 ? revenue / sales.length : 0
  const delivered = orders.filter((o) => o.status === 'Delivered').length
  const inProgress = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length
  const couponSavings = sales.reduce((sum, o) => sum + o.discount, 0)

  const stats = [
    { icon: 'fa-receipt', label: 'Total orders', value: orders.length },
    { icon: 'fa-indian-rupee-sign', label: 'Revenue', value: money(revenue) },
    { icon: 'fa-chart-line', label: 'Profit', value: money(profit), tone: profit >= 0 ? 'good' : 'bad' },
    { icon: 'fa-percent', label: 'Profit margin', value: margin.toFixed(1) + '%' },
    { icon: 'fa-basket-shopping', label: 'Average order', value: money(avgOrder) },
    { icon: 'fa-truck-fast', label: 'In progress', value: inProgress },
    { icon: 'fa-circle-check', label: 'Delivered', value: delivered },
    { icon: 'fa-ticket', label: 'Coupon savings', value: money(couponSavings) },
  ]

  // Last 7 days of revenue and profit for the bar chart.
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toDateString()
  })
  const daily = days.map((day) => {
    const list = sales.filter((o) => new Date(o.date).toDateString() === day)
    const rev = list.reduce((s, o) => s + o.total, 0)
    return { day, rev, profit: rev - list.reduce((s, o) => s + o.cost, 0), label: new Date(day).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric' }) }
  })
  const maxRev = Math.max(1, ...daily.map((d) => d.rev))

  // Orders per status.
  const statusCounts = [...ORDER_STEPS, 'Cancelled'].map((s) => ({ s, n: orders.filter((o) => o.status === s).length }))
  const maxStatus = Math.max(1, ...statusCounts.map((x) => x.n))

  // Best sellers by units sold (reduce builds a total per product).
  const byProduct = {}
  sales.forEach((o) => o.items.forEach((i) => {
    byProduct[i.id] = byProduct[i.id] || { name: i.name, units: 0, revenue: 0 }
    byProduct[i.id].units += i.qty
    byProduct[i.id].revenue += i.price * i.qty
  }))
  const best = Object.values(byProduct).sort((a, b) => b.units - a.units).slice(0, 5)

  if (orders.length === 0) {
    return (
      <section className="admin-panel empty-admin">
        <i className="fa-solid fa-chart-column empty-icon" />
        <h2>No orders yet</h2>
        <p>Revenue, profit and tracking appear here once customers place orders. Open the Orders tab to add sample orders.</p>
      </section>
    )
  }

  return (
    <>
      <div className="stat-grid">
        {stats.map((s) => (
          <div className={`stat-card ${s.tone || ''}`} key={s.label}>
            <span className="stat-icon"><i className={`fa-solid ${s.icon}`} /></span>
            <div><p>{s.label}</p><strong>{s.value}</strong></div>
          </div>
        ))}
      </div>

      <div className="admin-two">
        <section className="admin-panel">
          <h2>Last 7 days</h2>
          <div className="chart-legend"><span className="lg rev" /> Revenue <span className="lg pro" /> Profit</div>
          <div className="bar-chart" role="img" aria-label="Revenue and profit for the last seven days">
            {daily.map((d) => (
              <div className="bar-col" key={d.day}>
                <div className="bars">
                  <div className="bar rev" style={{ height: `${(d.rev / maxRev) * 100}%` }} title={`Revenue ${money(d.rev)}`} />
                  <div className="bar pro" style={{ height: `${(Math.max(d.profit, 0) / maxRev) * 100}%` }} title={`Profit ${money(d.profit)}`} />
                </div>
                <span>{d.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <h2>Orders by status</h2>
          {statusCounts.map(({ s, n }) => (
            <div className="hbar-row" key={s}>
              <span>{s}</span>
              <div className="hbar"><div style={{ width: `${(n / maxStatus) * 100}%` }} /></div>
              <strong>{n}</strong>
            </div>
          ))}
        </section>
      </div>

      <div className="admin-two">
        <section className="admin-panel">
          <h2>Best selling products</h2>
          <table className="admin-table compact">
            <thead><tr><th>Product</th><th>Units</th><th>Revenue</th></tr></thead>
            <tbody>{best.map((b) => <tr key={b.name}><td>{b.name}</td><td>{b.units}</td><td>{money(b.revenue)}</td></tr>)}</tbody>
          </table>
        </section>
        <section className="admin-panel">
          <h2>Recent orders</h2>
          <table className="admin-table compact">
            <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Date</th></tr></thead>
            <tbody>{orders.slice(0, 5).map((o) => <tr key={o.id}><td>{o.id}</td><td>{o.customer.name}</td><td>{money(o.total)}</td><td>{formatDate(o.date)}</td></tr>)}</tbody>
          </table>
        </section>
      </div>
      <p className="muted small">Profit = amount paid minus the estimated cost price (70% of each product's original price). Cancelled orders are not counted.</p>
    </>
  )
}
