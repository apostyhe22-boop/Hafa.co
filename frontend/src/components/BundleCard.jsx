function BundleCard({ bundle }) {
    return(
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

    )
}

export default BundleCard;