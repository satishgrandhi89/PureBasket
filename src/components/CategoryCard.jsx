import { Link } from 'react-router-dom'
import { categoryImage } from '../data/products.js'

// One clickable card in "Shop by category".
export default function CategoryCard({ category }) {
  return (
    <Link to={`/?category=${encodeURIComponent(category.name)}#products`} className="category-card">
      <img src={categoryImage(category.image)} alt={`${category.name} products`} loading="lazy" />
      <span>{category.name}</span>
    </Link>
  )
}
