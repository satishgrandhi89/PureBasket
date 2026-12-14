import { Link, useLocation } from 'react-router-dom'

export default function PaymentSuccess() {
  const { state } = useLocation()
  return (
    <div className="container page success-page">
      <svg className="checkmark" viewBox="0 0 52 52" role="img" aria-label="Success">
        <circle className="checkmark-circle" cx="26" cy="26" r="24" fill="none" />
        <path className="checkmark-tick" fill="none" d="M14 27 l8 8 l16 -17" />
      </svg>
      <h1>Payment Successful!</h1>
      <p className="lead">Thank you for shopping with PureBasket.</p>
      {state && <p className="muted">Order for {state.name} · Total ₹{state.total}</p>}
      {state && state.saved > 0 && <p className="ok-text">You saved ₹{state.saved} with coupon {state.coupon}</p>}
      {state && state.orderId && <p className="muted">Order ID: <strong>{state.orderId}</strong></p>}
      <div className="success-actions">
        <Link to="/products" className="btn btn-primary btn-lg">Continue shopping</Link>
        {state && state.orderId && <Link to="/orders" className="btn btn-outline btn-lg">Track order</Link>}
      </div>
    </div>
  )
}
