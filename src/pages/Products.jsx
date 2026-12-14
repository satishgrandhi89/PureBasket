import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import { sellingPrice } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductFilter from '../components/ProductFilter.jsx'

export default function Products() {
  const { products } = useProducts()
  const [params, setParams] = useSearchParams()
  const query = (params.get('q') || '').trim()
  const category = params.get('category') || 'All'

  // Highest selling price decides the right end of the price slider.
  const priceCeiling = Math.max(100, ...products.map((p) => sellingPrice(p)))
  const [maxPrice, setMaxPrice] = useState(1000)
  const [sort, setSort] = useState(params.get('sort') === 'deals' ? 'deals' : 'default')

  const setCategory = (value) => {
    const next = new URLSearchParams(params)
    if (value === 'All') next.delete('category')
    else next.set('category', value)
    setParams(next)
  }

  const reset = () => { setParams({}); setMaxPrice(priceCeiling); setSort('default') }

  // Search + category + price + sort all work together.
  const visible = useMemo(() => {
    let list = products
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
      .filter((p) => category === 'All' || p.category === category)
      .filter((p) => sellingPrice(p) <= Math.max(maxPrice, 0))
    if (sort === 'low') list = [...list].sort((a, b) => sellingPrice(a) - sellingPrice(b))
    if (sort === 'deals') list = [...list].sort((a, b) => b.discount - a.discount)
    if (sort === 'high') list = [...list].sort((a, b) => sellingPrice(b) - sellingPrice(a))
    return list
  }, [products, query, category, maxPrice, sort])

  return (
    <div className="container page">
      <h1>{category === 'All' ? 'All products' : category}</h1>
      <p className="muted">{visible.length} product{visible.length === 1 ? '' : 's'} found{query && ` for "${query}"`}</p>

      <div className="products-layout">
        <ProductFilter category={category} setCategory={setCategory} maxPrice={maxPrice} setMaxPrice={setMaxPrice}
          sort={sort} setSort={setSort} priceCeiling={Math.max(priceCeiling, maxPrice)} onReset={reset} />
        <div>
          {visible.length === 0 ? (
            <div className="empty-box">
              <h2>No matching products</h2>
              <p>Try a different name, category or price range.</p>
              <button className="btn btn-primary" onClick={reset}>Clear filters</button>
            </div>
          ) : (
            <div className="product-grid">
              {visible.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
