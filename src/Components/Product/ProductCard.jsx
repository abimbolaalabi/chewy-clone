
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      
      <div className="product-info">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
      </div>

      <div className="product-rating">
        <span>{product.rating}</span>
        {"⭐".repeat(Math.floor(product.rating))}
        <span className="reviews">({product.reviews})</span>
      </div>

      <div className="product-price">
        <p>${product.price}</p>
        <p>${product.autoship} Autoship</p>
      </div>

      <p className="product-discount">Save 50% on your first Autoship</p>
      <p className="product-deal">+1 deal</p>
      <p className="product-note">📄 Prescription Item</p>
    </div>
  );
};

export default ProductCard;
