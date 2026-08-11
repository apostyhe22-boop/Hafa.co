function ProductCard({ product }) {
    return(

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

    )
}

export default ProductCard;