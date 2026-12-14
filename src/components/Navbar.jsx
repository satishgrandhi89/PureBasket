import { useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { categories, bannerImage } from '../data/products.js'
import SearchBar from './SearchBar.jsx'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const { cartCount } = useCart()
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const productsActive = pathname === "/products" || (pathname === "/" && hash === "#products")
  const homeActive = pathname === "/" && !productsActive

  const closeMenu = () => { setMenuOpen(false); setCatOpen(false) }

  const goCategory = (name) => {
    navigate(`/?category=${encodeURIComponent(name)}#products`)
    closeMenu()
  }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={closeMenu} aria-label="PureBasket home">
          <img src={bannerImage('logo')} alt="" className="logo-img" />
          <span className="logo-text">PureBasket</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main">
          <Link to="/" className={homeActive ? "active" : undefined} aria-current={homeActive ? "page" : undefined} onClick={() => { closeMenu(); window.scrollTo(0, 0) }}>Home</Link>

          <div className={`dropdown ${catOpen ? 'show' : ''}`}>
            <button className="link-btn" aria-expanded={catOpen} onClick={() => setCatOpen(!catOpen)}>
              Categories <i className="fa-solid fa-chevron-down caret" />
            </button>
            <ul className="dropdown-menu">
              {categories.map((c) => (
                <li key={c.id}><button onClick={() => goCategory(c.name)}>{c.name}</button></li>
              ))}
            </ul>
          </div>

          <Link to="/#products" className={productsActive ? "active" : undefined} aria-current={productsActive ? "location" : undefined} onClick={() => { closeMenu(); if (pathname === "/") document.getElementById("products")?.scrollIntoView({ block: "start" }) }}>Products</Link>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          <div className="nav-search-mobile"><SearchBar onDone={closeMenu} /></div>
        </nav>

        <div className="nav-search"><SearchBar /></div>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle dark mode" title="Dark / light mode">
            <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`} />
          </button>

          <Link to="/cart" className="icon-btn cart-btn" id="cart-icon" aria-label={`Cart with ${cartCount} items`}>
            <i className="fa-solid fa-cart-shopping" />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>

          {user && (
            <Link to="/orders" className="icon-btn" aria-label="My orders" title="My orders"><i className="fa-solid fa-box" /></Link>
          )}

          {user ? (
            <button className="icon-btn" title={`Logout ${user.name}`} aria-label="Logout"
              onClick={() => { logout(); showToast('Logged out'); navigate('/') }}><i className="fa-solid fa-right-from-bracket" /></button>
          ) : (
            <Link to="/login" className="icon-btn" aria-label="Login" title="Login"><i className="fa-solid fa-user" /></Link>
          )}

          <button className="icon-btn hamburger" aria-label="Open menu" aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>
      </div>
    </header>
  )
}
