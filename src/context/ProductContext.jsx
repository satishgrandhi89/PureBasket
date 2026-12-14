import { createContext, useContext, useEffect, useState } from 'react'
import { defaultProducts } from '../data/products.js'

const ProductContext = createContext()

// ProductContext holds the product list for the whole site.
// Admin changes are saved in localStorage so they stay after a refresh.
export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('pb_products_v2')
      const list = saved ? JSON.parse(saved) : null
      // Use saved products only if they look valid (each has an id, name and an image source).
      const valid = Array.isArray(list) && list.length > 0 && list.every((p) => p.id && p.name && (p.image || p.imageKey))
      return valid ? list : defaultProducts
    } catch {
      return defaultProducts
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('pb_products_v2', JSON.stringify(products))
    } catch {
      alert('Browser storage is full. Use a smaller image or an image URL.')
    }
  }, [products])

  const addProduct = (product) => {
    const nextId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1
    setProducts([...products, { ...product, id: nextId, featured: false }])
  }

  const updateProduct = (id, changes) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, ...changes } : p)))
  }

  const resetProducts = () => setProducts(defaultProducts)

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, resetProducts }}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProducts = () => useContext(ProductContext)
