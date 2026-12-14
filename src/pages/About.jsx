import { bannerImage } from '../data/products.js'

export default function About() {
  const values = [
    ['fa-leaf', 'Fresh and checked', 'Every product is checked for freshness and packaging before it leaves our store.'],
    ['fa-truck-fast', 'Free delivery', 'Orders are delivered to your door at no extra charge.'],
    ['fa-handshake', 'Customer first', 'If something is wrong with your order, tell us and we will put it right.'],
  ]
  return (
    <div className="container page about">
      <h1>About PureBasket</h1>
      <div className="about-row">
        <div>
          <h2>Who we are</h2>
          <p>PureBasket is an online grocery store for everyday dairy, grains, snacks, drinks, spices and household items.</p>
          <h2>Our mission</h2>
          <p>To make everyday shopping simple, with clear prices, clear weights and free delivery.</p>
        </div>
        <img src={bannerImage('about-1')} alt="Milk, eggs, butter and curd" />
      </div>
      <div className="about-row reverse">
        <div>
          <h2>Quality groceries</h2>
          <p>We choose trusted suppliers and keep our stock moving, so the oil, spices and staples you order are fresh with a long shelf life.</p>
        </div>
        <img src={bannerImage('about-2')} alt="Cooking oil, turmeric, chilli powder and garam masala" />
      </div>
      <div className="about-row">
        <div>
          <h2>Everything for the home</h2>
          <p>From detergent and dishwash liquid to soap and tissue paper, your household essentials are in the same order as your groceries.</p>
        </div>
        <img src={bannerImage('about-3')} alt="Detergent, dishwash liquid, soap and tissue paper" />
      </div>
      <div className="feature-grid three">
        {values.map(([icon, title, text]) => (
          <div className="feature-card" key={title}>
            <span className="feature-icon"><i className={`fa-solid ${icon}`} /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </div>
        ))}
      </div>
    </div>
  )
}
