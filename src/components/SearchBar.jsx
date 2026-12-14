import { useNavigate, useSearchParams, useLocation } from 'react-router-dom'

// The search text is kept in the URL (?q=milk) so the navbar and Products page stay in sync.
export default function SearchBar({ onDone }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const value = params.get('q') || ''

  const handleChange = (e) => {
    const q = e.target.value
    const next = new URLSearchParams(location.pathname === '/' ? params : '')
    if (q) next.set('q', q)
    else next.delete('q')
    navigate({ pathname: '/', search: next.toString(), hash: '#products' }, { replace: location.pathname === '/' })
  }

  return (
    <form className="searchbar" role="search" onSubmit={(e) => { e.preventDefault(); onDone && onDone() }}>
      <label htmlFor="site-search" className="sr-only">Search products</label>
      <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
      <input id="site-search" type="search" placeholder="Search groceries..." value={value} onChange={handleChange} />
    </form>
  )
}
