import { useEffect } from 'react'
import { Link, useLocation, useSearchParams, useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import { categories, bannerImage, sellingPrice } from '../data/products.js'
import { coupons } from '../data/coupons.js'
import CategoryCard from '../components/CategoryCard.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Carousel from '../components/Carousel.jsx'

export default function Home() {
  const { products } = useProducts()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const category = params.get('category') || 'All'
  const query = (params.get('q') || '').trim().toLowerCase()
  const sort = params.get('sort')
  const visible = products.filter((p) => (category === 'All' || p.category === category) && p.name.toLowerCase().includes(query))
  if (sort === 'deals') visible.sort((a, b) => b.discount - a.discount)
  useEffect(() => {
    if (hash === '#products') document.getElementById('products')?.scrollIntoView({ block: 'start' })
  }, [hash, category, query, sort])
  // Deals of the day: the products with the biggest discounts (sort() + slice()).
  const topDeals = [...products].sort((a, b) => b.discount - a.discount).slice(0, 5)

  // The three offer cards use real products so prices always match.
  const offers = [
    { img: 'offer-dairy', title: 'Dairy offers', note: 'Milk, butter and cheese', id: 1, bg: 'offer-blue' },
    { img: 'offer-snacks', title: 'Snack offers', note: 'Chips, chocolates and cookies', id: 16, bg: 'offer-orange' },
    { img: 'offer-pantry', title: 'Pantry offers', note: 'Oil, rice and spices', id: 25, bg: 'offer-yellow' },
  ].map((o) => ({ ...o, product: products.find((p) => p.id === o.id) }))

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>Fresh Groceries, <span>Delivered with Care.</span></h1>
            <p>Dairy, grains, snacks, drinks, spices and household essentials, delivered to your doorstep.</p>
            <div className="hero-buttons">
              <Link to="/#products" className="btn btn-primary btn-lg">Shop now <i className="fa-solid fa-arrow-right" /></Link>
              <Link to="/?sort=deals#products" className="btn btn-outline btn-lg">Explore deals</Link>
            </div>
          </div>
          <img className="hero-img" src={bannerImage('hero')} alt="Milk, rice, eggs, cookies and juice" />
        </div>
      </section>

      <section className="container section">
        <div className="panel">
          <h2 className="section-title center">Shop by category</h2>
          <div className="category-grid">
            {categories.map((c) => <CategoryCard key={c.id} category={c} />)}
          </div>
        </div>
      </section>

      <section id="products" className="container section home-catalog">
        <div className="section-head">
          <h2 className="section-title">{category === 'All' ? 'All products' : category}</h2>
          <span className="muted">{visible.length} products</span>
        </div>
        <div className="catalog-tabs" aria-label="Filter by category">
          {['All', ...categories.map((c) => c.name)].map((name) => (
            <button key={name} className={`btn ${category === name ? 'btn-primary' : 'btn-outline'}`} aria-pressed={category === name}
              onClick={() => { const next = new URLSearchParams(params); if (name === 'All') next.delete('category'); else next.set('category', name); navigate({ pathname: "/", search: next.toString(), hash: "#products" }) }}>{name}</button>
          ))}
          {(query || sort) && <Link className="btn btn-outline" to="/#products">Clear filters</Link>}
        </div>
        {visible.length ? <div className="product-grid">{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div> : <p>No matching products. Try another category or search.</p>}
      </section>

      <section className="container section">
        <Carousel />
      </section>

      <section className="container section">
        <h2 className="section-title">Special offers</h2>
        <div className="offers-grid">
          {offers.map((o) => (
            <Link to="/#products" key={o.title} className={`offer-card ${o.bg}`}>
              <div>
                <h3>{o.title}</h3>
                <p>{o.note}</p>
                {o.product && (
                  <p className="offer-price">
                    {o.product.name}: <strong>₹{sellingPrice(o.product)}</strong>{' '}
                    <s>₹{o.product.price}</s> <span className="offer-pct">{o.product.discount}% off</span>
                  </p>
                )}
              </div>
              <img src={bannerImage(o.img)} alt={`${o.title} products`} loading="lazy" />
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="coupon-banner">
          <div>
            <h2>Save more with coupon codes</h2>
            <p>Enter a code on the payment page to get an extra discount on your order.</p>
            <div className="coupon-chips">
              {coupons.map((c) => (
                <span key={c.code} className="coupon-chip"><strong>{c.code}</strong> {c.type === 'percent' ? `${c.value}% off` : `₹${c.value} off`} over ₹{c.minOrder}</span>
              ))}
            </div>
          </div>
          <Link to="/#products" className="btn btn-light btn-lg">Shop now</Link>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="section-title">Deals of the day</h2>
          <Link to="/?sort=deals#products" className="view-all">View all deals <i className="fa-solid fa-arrow-right" /></Link>
        </div>
        <div className="product-grid">
          {topDeals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="container section">
        <div className="panel">
          <h2 className="section-title center">Why choose PureBasket</h2>
          <div className="feature-grid">
            {[
              ['fa-truck-fast', 'Free delivery', 'Delivery to your door on every order.'],
              ['fa-circle-check', 'Quality checked', 'Products are checked for freshness and packaging.'],
              ['fa-tags', 'Fair prices', 'Clear prices and weights, with regular discounts.'],
              ['fa-headset', 'Customer support', 'Contact us if anything is wrong with your order.'],
            ].map(([icon, title, text]) => (
              <div className="feature-card" key={title}>
                <span className="feature-icon"><i className={`fa-solid ${icon}`} /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">What our customers say</h2>
        <div className="review-grid">
          {[
            ['Asha R.', 'Hyderabad', 'Milk and eggs arrived on time, and the coupon saved me a nice amount.'],
            ['Kiran M.', 'Warangal', 'Prices are clear and the cart is easy to use. My monthly rice and dal order is sorted.'],
            ['Meena S.', 'Vijayawada', 'Good snack deals and neat packaging. Everything was as shown.'],
          ].map(([name, place, text]) => (
            <figure className="review-card" key={name}>
              <div className="stars" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((n) => <i key={n} className="fa-solid fa-star" />)}
              </div>
              <blockquote>{text}</blockquote>
              <figcaption><strong>{name}</strong>, {place}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  )
}
