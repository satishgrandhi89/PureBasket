import { useRef } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { productImage, sellingPrice } from '../data/products.js'

// Moves a copy of the product image from the card to the cart icon.
function flyToCart(imgElement) {
  const cart = document.getElementById('cart-icon')
  if (!imgElement || !cart) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return // respect accessibility setting

  const from = imgElement.getBoundingClientRect()
  const to = cart.getBoundingClientRect()
  const clone = imgElement.cloneNode()
  clone.className = 'fly-image'
  clone.style.left = from.left + 'px'
  clone.style.top = from.top + 'px'
  clone.style.width = from.width + 'px'
  clone.style.height = from.height + 'px'
  document.body.appendChild(clone)

  const animation = clone.animate(
    [
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      {
        transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(0.1)`,
        opacity: 0.4,
      },
    ],
    { duration: 800, easing: 'ease-in-out' }
  )
  animation.onfinish = () => clone.remove()
}

export default function ProductCard({ product }) {
  const imgRef = useRef(null)
  const { cart, addToCart, changeQty } = useCart()
  const qty = cart.find((item) => item.id === product.id)?.qty || 0
  const { showToast } = useToast()
  const image = productImage(product)
  const finalPrice = sellingPrice(product)

  const handleAdd = () => {
    flyToCart(imgRef.current)
    addToCart(product, image, 1)
    showToast(`${product.name} added to cart`)
  }

  return (
    <article className="product-card">
      {product.discount > 0 && <span className="discount-tag">{product.discount}% OFF</span>}
      <div className="product-img-wrap">
        <img ref={imgRef} src={image} alt={`${product.name}, ${product.weight}`} loading="lazy" />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="weight">{product.weight}</p>
        <p className="price-row">
          <span className="final-price">₹{finalPrice}</span>
          {product.discount > 0 && <span className="old-price">₹{product.price}</span>}
        </p>
        <div className="card-actions">
          <div className="qty-box" aria-label={`Quantity for ${product.name}`}>
            <button disabled={qty === 0} onClick={() => changeQty(product.id, -1)} aria-label="Decrease quantity"><i className="fa-solid fa-minus" /></button>
            <span>{qty}</span>
            <button onClick={handleAdd} aria-label="Increase quantity"><i className="fa-solid fa-plus" /></button>
          </div>
          <button className="btn btn-primary btn-add" onClick={handleAdd} aria-label={`Add ${product.name} to cart`} title="Add to cart"><i className="fa-solid fa-cart-plus" /></button>
        </div>
      </div>
    </article>
  )
}
