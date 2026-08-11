import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { products, bundles } from '../data/products'
import BundleCard from '../components/BundleCard'
import ProductCard from '../components/ProductCard'
import ProductCategory from '../components/ProductCategory'

function Products() {
  const [activeSlide, setActiveSlide] = useState(0)

  const { category } = useParams()
  const navigate = useNavigate()

  const filteredProducts = category
  ? products.filter((product) => {
      const productSlug = product.category
        .toLowerCase()
        .replace(/\s+/g, '-')

      return productSlug === category
    })
  : products

  const promotions = [
    {
      id: 1,
      batch: 'SPIDER-MAN',
      title: 'WEB OF STYLE',
      period: 'LIMITED DROP — 5 WEEKS',
    },
    {
      id: 2,
      batch: 'TOKYO STREET',
      title: 'URBAN AFTER DARK',
      period: 'PREVIOUS BATCH',
    },
    {
      id: 3,
      batch: 'SUMMER 2026',
      title: 'SECOND HAND SUMMER',
      period: 'PREVIOUS BATCH',
    },
  ]

  

  const currentPromotion = promotions[activeSlide]


  // ==========================================
// CATEGORY PAGE
// ==========================================

if (category) {
  const categoryTitle = category
    .split('-')
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ')

  return (
    <main className="products-page">

      <section className="individual-section">

        <div className="section-heading">

          <button
            type="button"
            onClick={() => navigate('/products')}
          >
            ← Kembali
          </button>

          <p className="section-label">
            CATEGORY COLLECTION
          </p>

          <h2>
            {categoryTitle}
          </h2>

          <p>
            Temukan semua produk {categoryTitle} dari H.A.F.A. CO.
          </p>

        </div>

        <div className="product-grid">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </section>

    </main>
  )
}

  // ==========================================
  // MAIN PRODUCTS PAGE
  // ==========================================

  return (
    <main className="products-page">

      {/* =========================
          PROMOTION / BATCH
      ========================= */}

      <section className="batch-promotion">

        <div className="batch-promotion-content">

          <p className="section-label">
            CURRENT COLLECTION
          </p>

          <h1>
            {currentPromotion.batch}
          </h1>

          <h2>
            {currentPromotion.title}
          </h2>

          <p className="batch-period">
            {currentPromotion.period}
          </p>

          <button
            type="button"
            onClick={() => {
              console.log(
                'Explore Batch:',
                currentPromotion.batch
              )
            }}
          >
            Explore Batch →
          </button>

        </div>

        <div className="batch-promotion-image">
          <span>
            PROMO
            <br />
            POSTER
          </span>
        </div>

        <div className="promotion-dots">

          {promotions.map((promotion, index) => (
            <button
              key={promotion.id}
              type="button"
              className={
                index === activeSlide ? 'active' : ''
              }
              onClick={() => setActiveSlide(index)}
            >
              {index + 1}
            </button>
          ))}

        </div>

      </section>


      {/* =========================
          BUNDLE
      ========================= */}

      <section className="bundle-section">

        <div className="section-heading">

          <p className="section-label">
            LIMITED PACKAGE
          </p>

          <h2>
            Bundle
          </h2>

          <p>
            Dapatkan beberapa item dalam satu paket
            dengan harga khusus.
          </p>

        </div>

        <div className="bundle-grid">

          {bundles.map((bundle) => (

            <BundleCard 
            key={bundle.id}
            bundle={bundle}
            />

          ))}

        </div>

      </section>


      {/* =========================
          INDIVIDUAL PRODUCTS
      ========================= */}

      <section className="individual-section">

        <div className="section-heading">

          <p className="section-label">
            SHOP INDIVIDUALLY
          </p>

          <h2>
            Products
          </h2>

          <p>
            Pilih item secara satuan sesuai kebutuhanmu.
          </p>

        </div>


        <ProductCategory
          title="T-Shirt"
          products={products.filter(
            (product) => product.category === 'T-Shirt'
          )}
        />


        <ProductCategory
          title="Hoodie"
          products={products.filter(
            (product) => product.category === 'Hoodie'
          )}
        />


        <ProductCategory
          title="Pants"
          products={products.filter(
            (product) => product.category === 'Pants'
          )}
        />


        <ProductCategory
          title="Custom Shoes"
          products={products.filter(
            (product) => product.category === 'Shoes'
          )}
        />

      </section>

    </main>
  )
  
}

export default Products