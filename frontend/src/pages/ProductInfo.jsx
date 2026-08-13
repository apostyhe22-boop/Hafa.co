import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

function ProductInfo() {
    const { id } = useParams()
    const navigate = useNavigate()

    const product = products.find(
        (product) => product.id === Number(id)
    )

    const [isFavorite, setIsFavorite] = useState(false)

    if (!product) {
        return (
            <main className="product-detail-page">

                <div className="product-not-found">
                    <h2>Produk tidak ditemukan</h2>

                    <button
                    type="button"
                    onClick={() => navigate('/products')}
                    >
                        ← Kembali ke Products
                    </button>
                </div>

            </main>
        )
    }

    const recommendedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 4)

    return (
        <main className="product-detail-page">

        {/* =========================
          PRODUCT NAVIGATION
        ========================= */}

        <div className="product-breadcrumb">

            <button
            type="button"
            onClick={() => navigate(-1)}
            >
                ← Kembali
            </button>

            <span>
                / {product.name}
            </span>

        </div>


        {/* =========================
          PRODUCT DETAIL
        ========================= */}

        <section className="detail-card">

            {/* IMAGE */}
            <div className="product-image-carousel">

                <div className="main-product-image">

                    <img
                    src={product.image}
                    alt={product.name}
                    />

                </div>

            </div>


            {/* INFO */}
            <div className="detail-container">

                <p className="product-category">
                    {product.category}
                </p>

                <h1 className="product-title">
                    {product.name}
                </h1>

                <p className="product-description">
                    Temukan {product.name} dengan kualitas pilihan
                    dari koleksi H.A.F.A. CO.
                </p>

                <strong className="product-price">
                    {product.price}
                </strong>


                {/* ACTIONS */}

                <div className="product-actions">

                    <button
                    type="button"
                    className={`favorite-button ${
                        isFavorite ? 'active' : ''
                    }`}
                    onClick={() => setIsFavorite(!isFavorite)}
                    >
                    {isFavorite ? '♥' : '♡'}
                    </button>

                    <button
                    type="button"
                    className="cart-button"
                    >
                        + Keranjang
                    </button>

                    <button
                    type="button"
                    className="buy-button"
                    >   
                        Beli Sekarang
                    </button>

                </div>

            </div>

        </section>


        {/* =========================
          OTHER PRODUCTS
        ========================= */}

        <section className="other-products">

            <div className="section-heading">

                <p className="section-label">
                    YOU MAY ALSO LIKE
                </p>

                <h2>
                    Produk Lainnya
                </h2>

                <p>
                    Temukan produk lainnya dari koleksi kami.
                </p>

            </div>


            <div className="product-grid">

                {recommendedProducts.map((item) => (

                    <ProductCard
                    key={item.id}
                    product={item}
                    />

                ))}

            </div>

        </section>

        </main>
    )
}

export default ProductInfo