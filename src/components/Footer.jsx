import { Link } from 'react-router-dom'
import { categories, bannerImage } from '../data/products.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo footer-logo">
            <img src={bannerImage('logo')} alt="" className="logo-img" />
            <span className="logo-text">PureBasket</span>
          </div>
          <p>Everyday dairy, grains, snacks, drinks, spices and household essentials, delivered to your door.</p>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.id}><Link to={`/products?category=${encodeURIComponent(c.name)}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="plain">
            <li><i className="fa-solid fa-envelope" /> hello@purebasket.example</li>
            <li><i className="fa-solid fa-phone" /> +91 98765 43210</li>
            <li><i className="fa-solid fa-location-dot" /> 12 Market Road, Hyderabad, Telangana</li>
          </ul>
        </div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} PureBasket. All rights reserved by Satish Grandhi.</div>
    </footer>
  )
}
