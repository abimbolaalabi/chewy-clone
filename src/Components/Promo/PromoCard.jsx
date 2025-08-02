
import "./PromoCard.css";

const PromoCard = () => {
  return (
    <div className="promo-card">
      <img src="public\dgLov.avif" alt="Promo" />
      <p className="promo-text">
        Up to 50% off your first Autoship order of flea & tick prevention meds
      </p>
      <a href="#" className="promo-link">
        Shop all flea & tick
      </a>
    </div>
  );
};

export default PromoCard;
