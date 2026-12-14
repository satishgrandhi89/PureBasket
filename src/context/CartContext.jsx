import { createContext, useContext, useEffect, useState } from 'react'
import { sellingPrice } from '../data/products.js'

const CartContext = createContext()

// CartContext keeps the cart items: [{ id, name, image, price, weight, qty }]
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pb_cart_v2') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('pb_cart_v2', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product, image, qty = 1) => {
    if (!Number.isInteger(qty) || qty <= 0) return
    setCart((current) => current.some((item) => item.id === product.id)
      ? current.map((item) => item.id === product.id ? { ...item, qty: item.qty + qty } : item)
      : [...current, { id: product.id, name: product.name, image, weight: product.weight, price: sellingPrice(product), qty }])
  }

  const changeQty = (id, amount) => {
    setCart((current) => current.map((item) => item.id === id ? { ...item, qty: item.qty + amount } : item).filter((item) => item.qty > 0))
  }

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id))
  const clearCart = () => setCart([])

  // reduce() adds everything up into one number
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <CartContext.Provider value={{ cart, cartCount, cartTotal, addToCart, changeQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
