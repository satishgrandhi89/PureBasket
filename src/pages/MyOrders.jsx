import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useOrders, money, formatDate } from '../context/OrdersContext.jsx'
import OrderTracker from '../components/OrderTracker.jsx'

// A customer's own orders with delivery tracking.
export default function MyOrders() {
  const { user } = useAuth()
  const { orders } = useOrders()
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />

  const mine = orders.filter((o) => o.customer.email.toLowerCase() === user.email.toLowerCase())

  return (
    <div className="container page">
      <h1>My orders</h1>
      {mine.length === 0 ? (
        <div className="empty-box">
          <i className="fa-solid fa-box-open empty-icon" />
          <h2>No orders yet</h2>
          <p>Your orders and their delivery status will appear here.</p>
          <Link to="/products" className="btn btn-primary">Start shopping</Link>
        </div>
      ) : (
        mine.map((o) => (
          <article className="order-card" key={o.id}>
            <header>
              <div><strong>Order {o.id}</strong><span className="muted"> · {formatDate(o.date)}</span></div>
              <span className={`status-pill s-${o.status.replace(/\s/g, '').toLowerCase()}`}>{o.status}</span>
            </header>
            <OrderTracker order={o} />
            <ul className="order-items">
              {o.items.map((i) => <li key={i.id}><span>{i.name} ({i.weight}) × {i.qty}</span><span>{money(i.price * i.qty)}</span></li>)}
            </ul>
            <p className="order-total">
              {o.discount > 0 && <span className="muted">Coupon {o.coupon}: -{money(o.discount)} · </span>}
              Total <strong>{money(o.total)}</strong>
            </p>
          </article>
        ))
      )}
    </div>
  )
}
