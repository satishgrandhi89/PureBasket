import { useState, useCallback } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import OpeningAnimation from './components/OpeningAnimation.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import PaymentSuccess from './pages/PaymentSuccess.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import MyOrders from './pages/MyOrders.jsx'
import AdminDashboard from './admin/AdminDashboard.jsx'

export default function App() {
  // Show the opening animation once each time the website is loaded.
  const [showIntro, setShowIntro] = useState(true)
  const finishIntro = useCallback(() => setShowIntro(false), [])
  const { pathname } = useLocation()
  const isAdminDashboard = pathname.startsWith('/admin/dashboard')

  if (showIntro) return <OpeningAnimation onFinish={finishIntro} />

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      {!isAdminDashboard && <Navbar />}
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* /admin opens the shared login page */}
          <Route path="/admin" element={<Navigate to="/login" replace />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<div className="container page"><h1>Page not found</h1></div>} />
        </Routes>
      </main>
      {!isAdminDashboard && <Footer />}
    </>
  )
}
