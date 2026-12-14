import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productImageByKey } from '../data/products.js'

// Each slide: a title, short text, a category link and three product photos (imageKeys).
const SLIDES = [
  { title: 'Dairy and eggs', text: 'Milk, eggs, butter, cheese and paneer. Up to 13% off.', category: 'Dairy & Eggs', color: 'slide-blue', keys: ['milk', 'eggs', 'butter'] },
  { title: 'Rice, flour and dal', text: 'Pantry staples for the month. Save up to 20%.', category: 'Rice & Grains', color: 'slide-sand', keys: ['rice', 'toor-dal', 'oats'] },
  { title: 'Snacks', text: 'Chips, cookies, chocolates and popcorn. Up to 20% off.', category: 'Snacks', color: 'slide-orange', keys: ['chips', 'cookies', 'chocolates'] },
  { title: 'Oil and spices', text: 'Cooking oil, turmeric, chilli powder and garam masala.', category: 'Oil & Spices', color: 'slide-yellow', keys: ['turmeric', 'chilli-powder', 'garam-masala'] },
  { title: 'Household essentials', text: 'Detergent, dishwash, soap and tissues. Up to 25% off.', category: 'Household Essentials', color: 'slide-lilac', keys: ['detergent', 'dishwash-liquid', 'soap'] },
]

// A simple image carousel built with useState and useEffect (no extra libraries).
export default function Carousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [touchStart, setTouchStart] = useState(null)
  const count = SLIDES.length
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const goTo = (i) => setIndex((i + count) % count)

  // Move to the next slide every 5 seconds (stops when hovered, focused or reduced motion is on).
  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 5000)
    return () => clearInterval(timer)
  }, [paused, reduceMotion, count])

  const onTouchEnd = (e) => {
    if (touchStart === null) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) goTo(index + (diff > 0 ? 1 : -1))
    setTouchStart(null)
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Featured offers"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={(e) => setTouchStart(e.touches[0].clientX)} onTouchEnd={onTouchEnd}>
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {SLIDES.map((s, i) => (
          <div className={`carousel-slide ${s.color}`} key={s.title} role="group" aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`} aria-hidden={i !== index}>
            <div className="slide-text">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <Link to={`/?category=${encodeURIComponent(s.category)}#products`} className="btn btn-primary" tabIndex={i === index ? 0 : -1}>
                Shop {s.category}
              </Link>
            </div>
            <div className="slide-photos">
              {s.keys.map((k) => (
                <img key={k} src={productImageByKey(k)} alt={k.replace(/-/g, ' ')} loading={i === 0 ? 'eager' : 'lazy'} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-btn prev" onClick={() => goTo(index - 1)} aria-label="Previous slide"><i className="fa-solid fa-chevron-left" /></button>
      <button className="carousel-btn next" onClick={() => goTo(index + 1)} aria-label="Next slide"><i className="fa-solid fa-chevron-right" /></button>

      <div className="carousel-dots">
        {SLIDES.map((s, i) => (
          <button key={s.title} className={i === index ? 'active' : ''} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} aria-current={i === index} />
        ))}
      </div>
    </div>
  )
}
