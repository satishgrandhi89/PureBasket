import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useProducts } from '../context/ProductContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { productImage, sellingPrice } from '../data/products.js'
import AddProduct from './AddProduct.jsx'
import EditProduct from './EditProduct.jsx'
import AdminOverview from './AdminOverview.jsx'
import AdminOrders from './AdminOrders.jsx'

export default function AdminDashboard() {
  const { adminLogout } = useAuth()
  const { products, resetProducts } = useProducts()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const [tab, setTab] = useState('overview') // 'overview' | 'orders' | 'products'
  const [mode, setMode] = useState('list') // inside Products: 'list' | 'add' | 'edit'
  const [editing, setEditing] = useState(null)

  const logout = () => { adminLogout(); showToast('Logged out'); navigate('/login') }

  const handleReset = () => {
    if (window.confirm('Reset all products to the original list? Your changes will be lost.')) {
      resetProducts()
      showToast('Products reset to defaults')
    }
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <h1>PureBasket admin</h1>
          <p>{products.length} products in store</p>
        </div>
        <div className="admin-header-actions">
          <Link to="/" className="btn btn-outline-light"><i className="fa-solid fa-store" /> View store</Link>
          <button className="btn btn-light" onClick={logout}><i className="fa-solid fa-right-from-bracket" /> Logout</button>
        </div>
      </header>

      <nav className="admin-tabs" aria-label="Dashboard sections">
        {[['overview', 'fa-chart-pie', 'Overview'], ['orders', 'fa-truck-fast', 'Orders and tracking'], ['products', 'fa-boxes-stacked', 'Products']].map(([id, icon, label]) => (
          <button key={id} className={tab === id ? 'active' : ''} onClick={() => { setTab(id); setMode('list') }}>
            <i className={`fa-solid ${icon}`} /> {label}
          </button>
        ))}
      </nav>

      <div className="admin-body">
        {tab === 'overview' && <AdminOverview />}
        {tab === 'orders' && <AdminOrders />}
        {tab === 'products' && (
          <>
        {mode === 'add' && <AddProduct onDone={() => setMode('list')} />}
        {mode === 'edit' && editing && <EditProduct product={editing} onDone={() => { setMode('list'); setEditing(null) }} />}

        {mode === 'list' && (
          <section className="admin-panel">
            <div className="admin-toolbar">
              <h2>Products</h2>
              <div>
                <button className="btn btn-primary" onClick={() => setMode('add')}><i className="fa-solid fa-plus" /> Add product</button>{' '}
                <button className="btn btn-outline" onClick={handleReset}>Reset to defaults</button>
              </div>
            </div>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr><th>ID</th><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Weight</th><th>Discount</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td><img src={productImage(p)} alt={p.name} className="thumb" /></td>
                      <td>{p.name}</td>
                      <td>{p.category}</td>
                      <td>₹{p.price}{p.discount > 0 && <small> (sells ₹{sellingPrice(p)})</small>}</td>
                      <td>{p.weight}</td>
                      <td>{p.discount}%</td>
                      <td><button className="btn btn-small btn-outline" onClick={() => { setEditing(p); setMode('edit') }}>Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
          </>
        )}
      </div>
    </div>
  )
}
