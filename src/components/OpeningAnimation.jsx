import { useEffect, useState } from 'react'
import { bannerImage, productImage, defaultProducts } from '../data/products.js'

// Items that fall into the basket (picked by imageKey from our product list).
const FALLING = ['milk', 'rice', 'eggs', 'biscuits', 'fruit-juice', 'tea']

// Stage 0: items fall -> Stage 1: logo appears -> Stage 2: fade out -> finish
export default function OpeningAnimation({ onFinish }) {
  const [stage, setStage] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 2000)
    const t2 = setTimeout(() => setStage(2), 3300)
    const t3 = setTimeout(onFinish, 3800)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onFinish])

  return (
    <div className={`opening ${stage === 2 ? 'opening-out' : ''}`} role="presentation">
      <div className={`opening-scene ${stage >= 1 ? 'basket-bounce' : ''}`}>
        {FALLING.map((key, i) => (
          <img key={key} className="falling-item" style={{ '--i': i }} alt=""
            src={productImage(defaultProducts.find((p) => p.imageKey === key))} />
        ))}
        <img className="basket" src={bannerImage('basket')} alt="" />
      </div>
      <div className={`opening-brand ${stage >= 1 ? 'show' : ''}`}>
        <img src={bannerImage('logo')} alt="" />
        <h1>PureBasket</h1>
        <p>Fresh groceries, delivered with care</p>
      </div>
    </div>
  )
}
