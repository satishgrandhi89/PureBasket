import { Fragment, useState } from 'react'
import { useOrders, ALL_STATUSES, money, formatDate } from '../context/OrdersContext.jsx'
import { useProducts } from '../context/ProductContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import OrderTracker from '../components/OrderTracker.jsx'

// All orders with a status menu (this is the tracking update) and a detail view.
export default function AdminOrders() {
  const { orders, updateStatus, loadSamples, clearOrders } = useOrders()
  const { products } = useProducts()
  const { showToast } = useToast()
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [openId, setOpenId] = useState(null)

  const q = search.trim().toLowerCase()
  const list = orders
    .filter((o) => filter === 'All' || o.status === filter)
    .filter((o) => !q || o.id.toLowerCase().includes(q) || o.customer.name.toLowerCase().includes(q))

  const change = (o, status) => { updateStatus(o.id, status); showToast(`Order ${o.id} is now ${status}`) }
  const handleClear = () => {
    if (window.confirm('Delete all orders? This cannot be undone.')) { clearOrders(); showToast('All orders deleted') }
  }

  return (
    <section className="admin-panel">
      <div className="admin-toolbar">
        <h2>Orders ({list.length})</h2>
        <div className="toolbar-controls">
          <input className="mini-input" placeholder="Search order ID or name" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search orders" />
          <select className="mini-input" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
            <option>All</option>
            {ALL_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {orders.length === 0
            ? <button className="btn btn-primary" onClick={() => { loadSamples(products); showToast('Sample orders added') }}>Add sample orders</button>
            : <button className="btn btn-outline" onClick={handleClear}>Delete all orders</button>}
        </div>
      </div>

      {list.length === 0 ? (
        <p className="muted">{orders.length === 0 ? 'No orders yet.' : 'No orders match your search.'}</p>
      ) : (
        <div className="table-wrap">
          <table className="admin-table">
            <thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Tracking</th></tr></thead>
            <tbody>
              {list.map((o) => (
                <Fragment key={o.id}>
                  <tr>
                    <td><strong>{o.id}</strong></td>
                    <td>{formatDate(o.date)}</td>
                    <td>{o.customer.name}</td>
                    <td>{o.items.reduce((s, i) => s + i.qty, 0)}</td>
                    <td>{money(o.total)}</td>
                    <td>
                      <select className={`status-select s-${o.status.replace(/\s/g, '').toLowerCase()}`} value={o.status} onChange={(e) => change(o, e.target.value)} aria-label={`Status of ${o.id}`}>
                        {ALL_STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button className="btn btn-small btn-outline" onClick={() => setOpenId(openId === o.id ? null : o.id)} aria-expanded={openId === o.id}>
                        <i className={`fa-solid ${openId === o.id ? 'fa-chevron-up' : 'fa-location-dot'}`} /> {openId === o.id ? 'Hide' : 'Track'}
                      </button>
                    </td>
                  </tr>
                  {openId === o.id && (
                    <tr className="detail-row">
                      <td colSpan="7">
                        <OrderTracker order={o} />
                        <div className="detail-grid">
                          <div>
                            <h3>Items</h3>
                            {o.items.map((i) => <p key={i.id}>{i.name} ({i.weight}) × {i.qty} <span className="muted">· {money(i.price * i.qty)}</span></p>)}
                          </div>
                          <div>
                            <h3>Delivery</h3>
                            <p>{o.customer.name}<br />{o.customer.email}<br />{o.address}</p>
                          </div>
                          <div>
                            <h3>Payment summary</h3>
                            <p>Subtotal {money(o.subtotal)}<br />{o.discount > 0 && <>Coupon {o.coupon}: -{money(o.discount)}<br /></>}<strong>Total {money(o.total)}</strong><br /><span className="muted">Profit {money(o.total - o.cost)}</span></p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
