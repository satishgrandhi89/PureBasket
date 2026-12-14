import { categories } from '../data/products.js'

// Category, price range and sort controls. The parent (Products page) owns the values.
export default function ProductFilter({ category, setCategory, maxPrice, setMaxPrice, sort, setSort, priceCeiling, onReset }) {
  return (
    <aside className="filters" aria-label="Filter products">
      <div className="filter-group">
        <label htmlFor="cat-select">Category</label>
        <select id="cat-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="price-range">Maximum price: <strong>₹{maxPrice}</strong></label>
        <input id="price-range" type="range" min="0" max={priceCeiling} step="10" value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))} />
      </div>

      <div className="filter-group">
        <label htmlFor="sort-select">Sort by</label>
        <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="default">Featured</option>
          <option value="deals">Biggest discount</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      <button className="btn btn-outline" onClick={onReset}>Clear filters</button>
    </aside>
  )
}
