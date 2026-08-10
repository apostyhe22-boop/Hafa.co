import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Products() {
  const [activeSlide, setActiveSlide] = useState(0)

  const { category } = useParams()
  const navigate = useNavigate()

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

  const bundles = [
    {
      id: 1,
      name: 'Spider-Man Complete Set',
      description: 'Hoodie + Pants + Custom Converse',
      price: 'Rp750.000',
    },
    {
      id: 2,
      name: 'Spider-Man Street Set',
      description: 'T-Shirt + Pants',
      price: 'Rp350.000',
    },
  ]

  const products = [
    {
      id: 1,
      category: 'T-Shirt',
      name: 'Spider-Man Vintage Tee',
      price: 'Rp85.000',
      image: '/products/tshirt/spiderman-vintage.jpg',
    },
    {
      id: 2,
      category: 'T-Shirt',
      name: 'Spider-Man Graphic Tee',
      price: 'Rp95.000',
      image: '/products/tshirt/spiderman-graphic.jpg',
    },
    {
      id: 3,
      category: 'Hoodie',
      name: 'Spider-Man Custom Hoodie',
      price: 'Rp250.000',
      image: '/products/hoodie/spiderman-hoodie.jpg',
    },
    {
      id: 4,
      category: 'Pants',
      name: 'Spider-Man Custom Pants',
      price: 'Rp180.000',
      image: '/products/pants/spiderman-pants.jpg',
    },
    {
      id: 5,
      category: 'Shoes',
      name: 'Spider-Man Custom Converse',
      price: 'Rp450.000',
      image: '/products/shoes/spiderman-converse.jpg',
    },
  ]

  const currentPromotion = promotions[activeSlide]

  const filteredProducts = category
    ? products.filter(
        (product) =>
          product.category.toLowerCase() === category.toLowerCase()
      )
    : products

  // ==========================================
  // CATEGORY PAGE
  // ==========================================

  if (category) {
    const categoryTitle =
      category === 'shoes'
        ? 'Custom Shoes'
        : category.replace('-', ' ')

    return (
      <main className="products-page">

        <section className="individual-section">

          <div className="section-heading">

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

          <ProductCategory
            title={categoryTitle}
            products={filteredProducts}
          />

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

            <article
              className="bundle-card"
              key={bundle.id}
            >

              <div className="bundle-image">
                <span>
                  BUNDLE
                  <br />
                  PREVIEW
                </span>
              </div>

              <div className="bundle-info">

                <p className="product-category">
                  SPIDER-MAN BATCH
                </p>

                <h3>
                  {bundle.name}
                </h3>

                <p>
                  {bundle.description}
                </p>

                <div className="bundle-bottom">

                  <strong>
                    {bundle.price}
                  </strong>

                  <button type="button">
                    +
                  </button>

                </div>

              </div>

            </article>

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


// ==========================================
// PRODUCT CATEGORY COMPONENT
// ==========================================

function ProductCategory({ title, products }) {
  const navigate = useNavigate()

  const categorySlug = title
    .toLowerCase()
    .replace('custom ', '')
    .replace(' ', '-')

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

          <article
            className="product-card"
            key={product.id}
          >

            <div className="product-image">

              <img
                src={product.image}
                alt={product.name}
              />

            </div>

            <div className="product-info">

              <p className="product-category">
                {product.category}
              </p>

              <h4>
                {product.name}
              </h4>

              <div className="product-bottom">

                <strong>
                  {product.price}
                </strong>

                <button type="button">
                  +
                </button>

              </div>

            </div>

          </article>

        ))}

      </div>

    </div>
  )
}

export default Products