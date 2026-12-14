import { useState } from 'react'
import { categories, productImageByKey } from '../data/products.js'
import { useProducts } from '../context/ProductContext.jsx'
import { useToast } from '../context/ToastContext.jsx'

// Shared form used by both AddProduct and EditProduct.
export function ProductForm({ initial, onSubmit, onCancel, submitLabel }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  // Turn an uploaded picture into a data URL we can save in localStorage.
  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 300 * 1024) {
      setErrors({ ...errors, image: 'Image must be smaller than 300 KB. Use a smaller file or an image URL.' })
      return
    }
    const reader = new FileReader()
    reader.onload = () => { setForm({ ...form, image: reader.result }); setErrors({ ...errors, image: '' }) }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = {}
    if (form.name.trim().length < 2) found.name = 'Enter a product name.'
    if (!form.category) found.category = 'Choose a category.'
    if (!(Number(form.price) > 0)) found.price = 'Price must be more than 0.'
    if (!form.weight.trim()) found.weight = 'Enter a weight or quantity, e.g. 500 g.'
    const d = Number(form.discount)
    if (form.discount === '' || d < 0 || d > 90) found.discount = 'Discount must be between 0 and 90.'
    if (!form.image && !form.imageKey) found.image = 'Add an image URL or upload an image.'
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit({ ...form, name: form.name.trim(), weight: form.weight.trim(), price: Number(form.price), discount: d })
  }

  const preview = form.image || (form.imageKey ? productImageByKey(form.imageKey) : '')

  return (
    <form className="form-card admin-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="p-name">Product name</label>
          <input id="p-name" value={form.name} onChange={update('name')} />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="p-cat">Category</label>
          <select id="p-cat" value={form.category} onChange={update('category')}>
            <option value="">Choose category</option>
            {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          {errors.category && <p className="error-text">{errors.category}</p>}
        </div>
        <div className="field">
          <label htmlFor="p-price">Price (₹)</label>
          <input id="p-price" type="number" min="1" value={form.price} onChange={update('price')} />
          {errors.price && <p className="error-text">{errors.price}</p>}
        </div>
        <div className="field">
          <label htmlFor="p-weight">Weight or quantity</label>
          <input id="p-weight" value={form.weight} onChange={update('weight')} placeholder="500 g" />
          {errors.weight && <p className="error-text">{errors.weight}</p>}
        </div>
        <div className="field">
          <label htmlFor="p-disc">Discount (%)</label>
          <input id="p-disc" type="number" min="0" max="90" value={form.discount} onChange={update('discount')} />
          {errors.discount && <p className="error-text">{errors.discount}</p>}
        </div>
        <div className="field">
          <label htmlFor="p-img">Image URL</label>
          <input id="p-img" value={form.image && form.image.startsWith('data:') ? '' : form.image || ''}
            onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
        </div>
        <div className="field">
          <label htmlFor="p-file">Or upload image</label>
          <input id="p-file" type="file" accept="image/*" onChange={handleFile} />
        </div>
        <div className="field">
          <span className="label-like">Preview</span>
          {preview ? <img className="preview-img" src={preview} alt="Product preview" /> : <p className="muted small">No image yet.</p>}
        </div>
      </div>
      {errors.image && <p className="error-text">{errors.image}</p>}
      <div className="form-buttons">
        <button className="btn btn-primary" type="submit">{submitLabel}</button>
        {onCancel && <button className="btn btn-outline" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  )
}

export default function AddProduct({ onDone }) {
  const { addProduct } = useProducts()
  const { showToast } = useToast()
  const blank = { name: '', category: '', price: '', weight: '', discount: 0, image: '' }

  return (
    <section className="admin-panel">
      <h2>Add product</h2>
      <ProductForm
        initial={blank}
        submitLabel="Add product"
        onSubmit={(data) => { addProduct(data); showToast('Product added successfully'); onDone() }}
        onCancel={onDone}
      />
    </section>
  )
}
