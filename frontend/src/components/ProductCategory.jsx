import { useNavigate } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'

function ProductCategory({ title, products }) {
  const navigate = useNavigate()

  const categorySlug = title
    .toLowerCase()
    .replace('custom ', '')
    .replace(/\s+/g, '-')

  return (
    <div className="product-category-section">

      <div className="category-heading">

        <h3>
          {title}
        </h3>

        <button
          type="button"
          onClick={() => navigate(`/products/${categorySlug}`)}
        >
          Lihat Semua →
        </button>

      </div>

      <div className="product-grid">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </div>
  )
}

export default ProductCategory