import { createContext, useContext, useEffect, useState } from 'react'
import { makeSampleOrders } from '../data/sampleOrders.js'

const OrdersContext = createContext()

// The steps an order goes through. 'Cancelled' is a separate status.
export const ORDER_STEPS = ['Placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered']
export const ALL_STATUSES = [...ORDER_STEPS, 'Cancelled']

// Profit needs a cost price. We estimate the store buys each item at 70% of its original price (MRP).
export const COST_RATIO = 0.7

export const money = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
export const formatDate = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export const formatTime = (iso) => new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

// OrdersContext keeps every order placed on the site (saved in localStorage).
export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('pb_orders_v1') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('pb_orders_v1', JSON.stringify(orders))
    } catch {
      /* storage full: ignore */
    }
  }, [orders])

  const nextId = () => 'PB' + (orders.reduce((max, o) => Math.max(max, Number(o.id.slice(2)) || 0), 1000) + 1)

  const addOrder = (data) => {
    const now = new Date().toISOString()
    const order = { ...data, id: nextId(), date: now, status: 'Placed', history: [{ status: 'Placed', at: now }] }
    setOrders([order, ...orders])
    return order
  }

  const updateStatus = (id, status) => {
    const now = new Date().toISOString()
    setOrders(orders.map((o) => (o.id === id && o.status !== status ? { ...o, status, history: [...o.history, { status, at: now }] } : o)))
  }

  const loadSamples = (products) => setOrders([...makeSampleOrders(products), ...orders])
  const clearOrders = () => setOrders([])

  return (
    <OrdersContext.Provider value={{ orders, addOrder, updateStatus, loadSamples, clearOrders }}>
      {children}
    </OrdersContext.Provider>
  )
}

export const useOrders = () => useContext(OrdersContext)
