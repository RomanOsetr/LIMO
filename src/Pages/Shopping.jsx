import './Shopping.css';

export default function Shopping() {
    return (
        <div className="shopping-page">
            <section className="shopping-head">
                <h1>Marketplace Listings</h1>
                <p>Browse items from private sellers and add them to your cart.</p>
            </section>

            <section className="shopping-layout">
                <div className="catalog">
                    <article className="product-card">
                        <h3>iPhone 13, 128 GB</h3>
                        <p>Great condition, full package, battery health 87%.</p>
                        <strong>$420</strong>
                        <button>Add to cart</button>
                    </article>
                    <article className="product-card">
                        <h3>Columbia Winter Jacket</h3>
                        <p>Size M, lightly used, original item.</p>
                        <strong>$65</strong>
                        <button>Add to cart</button>
                    </article>
                    <article className="product-card">
                        <h3>Volkswagen Golf 2016</h3>
                        <p>Gasoline, automatic, 148,000 km, one owner.</p>
                        <strong>$10 900</strong>
                        <button>Add to cart</button>
                    </article>
                    <article className="product-card">
                        <h3>LEGO City Set</h3>
                        <p>Complete set, instructions included, original box available.</p>
                        <strong>$35</strong>
                        <button>Add to cart</button>
                    </article>
                </div>

                <aside className="cart-summary">
                    <h2>Current Cart</h2>
                    <div className="cart-item">
                        <span>iPhone 13, 128 GB</span>
                        <span>$420</span>
                    </div>
                    <div className="cart-item">
                        <span>LEGO City Set</span>
                        <span>$35</span>
                    </div>
                    <div className="cart-total">
                        <span>Total</span>
                        <strong>$455</strong>
                    </div>
                    <button className="checkout-btn">Proceed to checkout</button>
                </aside>
            </section>
        </div>
    )
}
