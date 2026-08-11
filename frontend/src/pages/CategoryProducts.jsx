import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

function CategoryProducts({ title, products }) {
  const navigate = useNavigate()

  const categorySlug = title
    .toLowerCase()
    .replace('custom ', '')
    .replace(/\s+/g, '-')

  return (
    <div className="product-category-section">

      <div className="category-heading">

        <button
          type="button"
          onClick={() => navigate(`/products`)}
        >
          ← Kembali
        </button>

        <h3>
          {title}
        </h3>

      </div>


      <div className="product-grid">

        {products.map((product) => (

          <ProductCard />

        ))}

      </div>

    </div>
  )
}

export default CategoryProducts;