import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { useProducts } from '../context/ProductContext.jsx'
import { useOrders, COST_RATIO } from '../context/OrdersContext.jsx'
import { coupons, applyCoupon } from '../data/coupons.js'

// Simulated checkout: name, address and an optional coupon. No payment details are collected.
export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const { showToast } = useToast()
  const { products } = useProducts()
  const { addOrder } = useOrders()
  const navigate = useNavigate()
  const [name, setName] = useState(user ? user.name : '')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState({})
  const [codeInput, setCodeInput] = useState('')
  const [couponCode, setCouponCode] = useState('') // the coupon that is currently applied
  const [couponMsg, setCouponMsg] = useState({ text: '', ok: true })
  const submitted = useRef(false)

  // Guests must log in first. We remember that they wanted /checkout and send them back after login.
  useEffect(() => {
    if (!user) showToast('Please login to continue to payment', 'error')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!user) return <Navigate to="/login" state={{ from: '/checkout' }} replace />
  if (cart.length === 0 && !submitted.current) return <Navigate to="/cart" replace />

  const applied = coupons.find((c) => c.code === couponCode)
  const result = applied ? applyCoupon(applied, cartTotal) : null
  const discount = result && result.ok ? result.amount : 0
  const finalTotal = cartTotal - discount

  // If the cart no longer qualifies, the coupon simply gives no discount (and we say so).
  const tryApply = (code) => {
    const coupon = coupons.find((c) => c.code === code.trim().toUpperCase())
    if (!coupon) {
      setCouponMsg({ text: 'Invalid coupon code.', ok: false })
      return showToast('Invalid coupon code', 'error')
    }
    const r = applyCoupon(coupon, cartTotal)
    setCouponMsg({ text: r.message, ok: r.ok })
    if (r.ok) {
      setCouponCode(coupon.code)
      setCodeInput('')
      showToast(`Coupon ${coupon.code} applied. You save ₹${r.amount}`)
    } else {
      showToast(r.message, 'error')
    }
  }

  const removeCoupon = () => { setCouponCode(''); setCouponMsg({ text: '', ok: true }); showToast('Coupon removed') }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = {}
    if (name.trim().length < 3) found.name = 'Enter your full name (at least 3 characters).'
    if (address.trim().length < 10) found.address = 'Enter your full delivery address (at least 10 characters).'
    setErrors(found)
    if (Object.keys(found).length > 0) return

    submitted.current = true
    // Save the order so the admin dashboard and "My orders" can show it.
    const items = cart.map((i) => {
      const product = products.find((p) => p.id === i.id)
      return { id: i.id, name: i.name, weight: i.weight, qty: i.qty, price: i.price, cost: Math.round((product ? product.price : i.price) * COST_RATIO) }
    })
    const saved = addOrder({
      customer: { name: name.trim(), email: user.email }, address: address.trim(), items,
      subtotal: cartTotal, discount, coupon: discount > 0 ? couponCode : '', total: finalTotal,
      cost: items.reduce((sum, i) => sum + i.cost * i.qty, 0),
    })
    const order = { name: name.trim(), total: finalTotal, saved: discount, coupon: discount > 0 ? couponCode : '', orderId: saved.id }
    clearCart() // order confirmed, so empty the cart
    navigate('/payment-success', { state: order, replace: true })
  }

  return (
    <div className="container page">
      <h1>Delivery details</h1>
      <div className="cart-layout">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="c-name">Full name</label>
            <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Asha Reddy" aria-invalid={!!errors.name} />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="c-address">Delivery address</label>
            <textarea id="c-address" rows="4" value={address} onChange={(e) => setAddress(e.target.value)}
              placeholder="House number, street, city, PIN code" aria-invalid={!!errors.address} />
            {errors.address && <p className="error-text">{errors.address}</p>}
          </div>

          <h2 className="coupon-title">Coupon codes</h2>
          <div className="coupon-input">
            <label htmlFor="coupon-code" className="sr-only">Coupon code</label>
            <input id="coupon-code" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} placeholder="Enter coupon code" />
            <button type="button" className="btn btn-outline" onClick={() => tryApply(codeInput)}>Apply</button>
          </div>
          {couponMsg.text && <p className={couponMsg.ok ? 'ok-text' : 'error-text'} role="status">{couponMsg.text}</p>}

          <ul className="coupon-list">
            {coupons.map((c) => {
              const r = applyCoupon(c, cartTotal)
              const isApplied = c.code === couponCode
              return (
                <li key={c.code} className={`coupon-card ${isApplied ? 'applied' : ''} ${r.ok ? '' : 'locked'}`}>
                  <div>
                    <strong className="coupon-code">{c.code}</strong>
                    <p>{c.desc}</p>
                    {!r.ok && <p className="coupon-need">{r.message}</p>}
                  </div>
                  {isApplied
                    ? <button type="button" className="btn btn-small btn-outline" onClick={removeCoupon}>Remove</button>
                    : <button type="button" className="btn btn-small btn-primary" disabled={!r.ok} onClick={() => tryApply(c.code)}>Apply</button>}
                </li>
              )
            })}
          </ul>

          <button className="btn btn-primary btn-lg" type="submit">Confirm order · ₹{finalTotal}</button>
        </form>

        <aside className="summary">
          <h2>Your order</h2>
          {cart.map((i) => (
            <div className="summary-row" key={i.id}><span>{i.name} × {i.qty}</span><span>₹{i.price * i.qty}</span></div>
          ))}
          <div className="summary-row line-top"><span>Subtotal</span><span>₹{cartTotal}</span></div>
          {discount > 0 && <div className="summary-row discount-row"><span>Coupon ({couponCode})</span><span>-₹{discount}</span></div>}
          <div className="summary-row"><span>Delivery</span><span>Free</span></div>
          <div className="summary-row total"><span>Total</span><span>₹{finalTotal}</span></div>
          {discount > 0 && <p className="ok-text center">You saved ₹{discount} on this order!</p>}
        </aside>
      </div>
    </div>
  )
}
