import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ProductProvider } from './context/ProductContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { OrdersProvider } from './context/OrdersContext.jsx'
import './styles/global.css'
import './styles/animations.css'
import './styles/admin.css'
import './styles/responsive.css' // keep last so media queries win

// Providers wrap the whole app so every component can use shared data (Context API).
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <ProductProvider>
              <CartProvider>
                <OrdersProvider>
                  <App />
                </OrdersProvider>
              </CartProvider>
            </ProductProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
)
