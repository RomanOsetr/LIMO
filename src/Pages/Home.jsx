import './Home.css'

export default function Home() {
    return (
        <div className="page-content home-page">
            <aside className='side-panel'>
                <h3>Quick Categories</h3>
                <button className='chip'>Cars</button>
                <button className='chip'>Clothing & Shoes</button>
                <button className='chip'>Electronics</button>
                <button className='chip'>Home Goods</button>
                <button className='chip'>Toys & Hobbies</button>
            </aside>

            <main className='main-cont'>
                <section className='home-hero'>
                    <h1>Marketplace for Private Listings</h1>
                    <p>Buy and sell items like on a classifieds board: cars, clothing, electronics, toys, and much more.</p>
                    <div className='hero-actions'>
                        <button>Create Listing</button>
                        <button className='secondary'>Browse Categories</button>
                    </div>
                </section>

                <section className='grid'>
                    <article className='grid-item'>
                        <h3>Used Cars for Sale</h3>
                        <p>Private listings for cars and motorcycles in your area.</p>
                        <span>Over 12,000 active offers</span>
                    </article>
                    <article className='grid-item'>
                        <h3>Clothing & Accessories</h3>
                        <p>New and pre-owned items for adults and kids at fair prices.</p>
                        <span>Updated daily</span>
                    </article>
                    <article className='grid-item'>
                        <h3>Electronics & Gadgets</h3>
                        <p>Phones, laptops, consoles, and accessories from private sellers.</p>
                        <span>Safer deal process</span>
                    </article>
                    <article className='grid-item'>
                        <h3>Home & Interior</h3>
                        <p>Furniture, decor, appliances, and useful everyday home items.</p>
                        <span>Trending this week</span>
                    </article>
                    <article className='grid-item'>
                        <h3>Kids & Toys</h3>
                        <p>Strollers, clothing, toys, and child development products.</p>
                        <span>Verified sellers</span>
                    </article>
                    <article className='grid-item'>
                        <h3>Hobbies & Sports</h3>
                        <p>Bikes, gym gear, musical instruments, and collectibles.</p>
                        <span>Negotiate directly</span>
                    </article>
                </section>
            </main>
        </div>
    )
}
