import './CreateOffer.css';

export default function CreateOffer() {
    return (
        <div className="create-offer-page">
            <section className="create-offer-head">
                <h1>Create a New Offer</h1>
                <p>Fill out the basic details so buyers can quickly understand your listing.</p>
            </section>

            <section className="create-offer-body">
                <form className="offer-form">
                    <div className="field">
                        <label>Listing Title</label>
                        <input type="text" placeholder="Example: iPhone 13, 128 GB, Blue" />
                    </div>

                    <div className="field">
                        <label>Category</label>
                        <select>
                            <option>Electronics</option>
                            <option>Cars</option>
                            <option>Clothing & Shoes</option>
                            <option>Home Goods</option>
                            <option>Toys & Hobbies</option>
                            <option>Sports & Fitness</option>
                        </select>
                    </div>

                    <div className="field">
                        <label>Condition</label>
                        <div className="chip-group">
                            <button type="button">New</button>
                            <button type="button" className="active">Like New</button>
                            <button type="button">Used</button>
                        </div>
                    </div>

                    <div className="field">
                        <label>Price</label>
                        <div className="price-row">
                            <input type="text" placeholder="$" />
                            <select>
                                <option>USD</option>
                                <option>EUR</option>
                                <option>UAH</option>
                            </select>
                        </div>
                    </div>

                    <div className="field">
                        <label>Location</label>
                        <input type="text" placeholder="City, district, or nearby landmark" />
                    </div>

                    <div className="field">
                        <label>Description</label>
                        <textarea rows="4" placeholder="Tell buyers about condition, defects, and what's included."></textarea>
                    </div>

                    <div className="field">
                        <label>Photos</label>
                        <div className="upload-row">
                            <div className="upload-box">Main photo</div>
                            <div className="upload-box">Side view</div>
                            <div className="upload-box">Extra</div>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="secondary">Save Draft</button>
                        <button type="submit">Publish Offer</button>
                    </div>
                </form>

                <aside className="offer-aside">
                    <div className="preview-card">
                        <h3>Preview</h3>
                        <p>How your listing will appear in the marketplace.</p>
                        <div className="preview-box">
                            <span className="tag">Like New</span>
                            <h4>iPhone 13, 128 GB</h4>
                            <p>Original box, battery health 87%, small scratch on frame.</p>
                            <strong>$420</strong>
                        </div>
                    </div>

                    <div className="tips-card">
                        <h3>Quick Tips</h3>
                        <ul>
                            <li>Add 3+ photos for better responses.</li>
                            <li>Describe defects honestly to avoid returns.</li>
                            <li>Set a fair price to sell faster.</li>
                        </ul>
                    </div>
                </aside>
            </section>
        </div>
    )
}
