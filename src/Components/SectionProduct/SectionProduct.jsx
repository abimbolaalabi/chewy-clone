
import './SectionProduct.css';


const products = [
    {
        id: 1,
        imageSrc: 'meds/nex.avif',
        name: 'NexGard PLUS Chewables for Dogs, 331-66 lbs. (Purple Box), 6 Chewable Tablets',
        rating: 4.6,
        reviewCount: '2.0K',
        originalPrice: '224.39',
        autoshipPrice: '213.17',
    },
    {
        id: 2,
        imageSrc: 'meds/simp.avif',
        name: 'Simparica Trio Chewable Tablet for Dogs, 44.1-88 lbs. (Green Box), 6 Chewable Tablets',
        rating: 4.6,
        reviewCount: '13K',
        originalPrice: '211.12',
        autoshipPrice: '200.56',
    },
    {
        id: 3,
        imageSrc: 'meds/nexgard.avif',
        name: 'NexGard COMBO Topical for Cats, 5.6-16.5 lbs. (Yellow Box), 6 Doses',
        rating: 4.6,
        reviewCount: '1.2K',
        originalPrice: '173.99',
        autoshipPrice: '165.29',
    },
    {
        id: 4,
        imageSrc: 'meds/rev.avif',
        name: 'Revolution Plus Topical Solution for Cats, 5.6-11 lbs. (Orange Box), 6 Doses',
        rating: 4.8,
        reviewCount: '4.4K',
        originalPrice: '154.40',
        autoshipPrice: '146.68',
    },
        {
        id: 5,
        imageSrc: 'meds/simp.avif',
        name: 'Simparica Trio Chewable Tablet for Dogs, 44.1-88 lbs. (Green Box), 6 Chewable Tablets',
        rating: 4.6,
        reviewCount: '13K',
        originalPrice: '211.12',
        autoshipPrice: '200.56',
    },
        {
        id: 5,
        imageSrc: 'meds/simp.avif',
        name: 'Simparica Trio Chewable Tablet for Dogs, 44.1-88 lbs. (Green Box), 6 Chewable Tablets',
        rating: 4.6,
        reviewCount: '13K',
        originalPrice: '211.12',
        autoshipPrice: '200.56',
    },
];

const ProductDisplay = () => {
    return (
        <div className="product-display-container">
            {/* The promotional card */}
            <div className="promo-card">
                <img className="promo-image" src="/dgLov.avif" alt="Dog and cat on a porch" />
                <div className="promo-content">
                    <h3>Up to 50% off your first Autoship order of flea & tick prevention meds</h3>
                    <a href="#shop-all">Shop all flea & tick</a>
                </div>
            </div>

            {/* The product cards are mapped from the data array */}
            {products.map(product => (
                <div className="product-item" key={product.id}>
                    <div className="product-image-wrapper">
                        <img className="product-image" src={product.imageSrc} alt={product.name} />
                    </div>
                    <div className="product-details">
                        <h4>{product.name}</h4>
                        <div className="rating-section">
                            <span className="stars">★★★★★</span>
                            <span className="rating-score">{product.rating}</span>
                            <span className="review-count">{product.reviewCount}</span>
                        </div>
                        <div className="price-section">
                            <span className="original-price">${product.originalPrice}</span>
                            <span className="autoship-price">${product.autoshipPrice}</span>
                            <span className="autoship-label">Autoship</span>
                        </div>
                        <p className="autoship-info">Save 50% on your first Autoship</p>
                        <p className="prescription-item">Prescription item</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductDisplay;