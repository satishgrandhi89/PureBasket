import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { bannerImage } from '../data/products.js'

export default function Cart() {
  const { cart, cartTotal, changeQty, removeFromCart } = useCart()
  const { showToast } = useToast()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="container page empty-cart">
        <img src={bannerImage('empty-cart')} alt="An empty shopping cart" />
        <h1>Your cart is empty</h1>
        <p className="muted">Add some fresh groceries and they will show up here.</p>
        <Link to="/products" className="btn btn-primary btn-lg">Continue shopping</Link>
      </div>
    )
  }

  const handleRemove = (item) => {
    removeFromCart(item.id)
    showToast(`${item.name} removed from cart`)
  }

  return (
    <div className="container page">
      <h1>Shopping cart</h1>
      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p className="muted">{item.weight} · ₹{item.price} each</p>
                <div className="qty-box">
                  <button onClick={() => changeQty(item.id, -1)} aria-label={`Decrease ${item.name}`}><i className="fa-solid fa-minus" /></button>
                  <span>{item.qty}</span>
                  <button onClick={() => changeQty(item.id, 1)} aria-label={`Increase ${item.name}`}><i className="fa-solid fa-plus" /></button>
                </div>
              </div>
              <div className="cart-right">
                <strong>₹{item.price * item.qty}</strong>
                <button className="link-danger" onClick={() => handleRemove(item)}><i className="fa-solid fa-trash-can" /> Remove</button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Items</span><span>{cart.reduce((s, i) => s + i.qty, 0)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>Free</span></div>
          <div className="summary-row total"><span>Total</span><span>₹{cartTotal}</span></div>
          <button className="btn btn-primary btn-block" disabled={cart.length === 0}
            onClick={() => navigate('/checkout')}>Proceed to payment</button>
          <Link to="/products" className="btn btn-outline btn-block">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
