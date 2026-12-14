import { useProducts } from '../context/ProductContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { ProductForm } from './AddProduct.jsx'

export default function EditProduct({ product, onDone }) {
  const { updateProduct } = useProducts()
  const { showToast } = useToast()

  return (
    <section className="admin-panel">
      <h2>Edit product #{product.id}</h2>
      <ProductForm
        initial={{ ...product, image: product.image || '' }}
        submitLabel="Save changes"
        onSubmit={(data) => {
          // If a new image was given it replaces the old one.
          updateProduct(product.id, { name: data.name, category: data.category, price: data.price, weight: data.weight, discount: data.discount, image: data.image })
          showToast('Product updated successfully')
          onDone()
        }}
        onCancel={onDone}
      />
    </section>
  )
}
