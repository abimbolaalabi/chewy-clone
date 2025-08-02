import "./FinalSec.css";

const FinalSec = () => {
  return (
    <div className="final-sec">
      <div className="final-wrapper">
        {/* Top Section */}
        <div className="top-section">
          {/* Country */}
          <div className="country">
            <img src="images/usa.png" alt="USA" />
            <p>United States</p>
          </div>

          {/* Links */}
          <div className="links">
            <p>About</p>
            <p>Investor Relations</p>
            <p>Affiliates</p>
            <p>Jobs</p>
            <p>FAQs</p>
            <p>Learn</p>
            <p>Give Back</p>
            <p>Gift Cards</p>
            <p>Sell on Chewy</p>
          </div>

          {/* Social Icons */}
          <div className="social-icons">
            <img src="socials/facebook.jpeg" alt="Facebook" />
            <img src="socials/youtube.jpeg" alt="YouTube" />
            <img src="socials/instagram.jpeg" alt="Instagram" />
            <img src="socials/tiktok.png" alt="TikTok" />
          </div>
        </div>

        {/* Bottom Section - App Badges */}
        <div className="badges">
          <img src="final/apple-store-badge.jpg" alt="Apple Store" />
          <img src="final/google_play_web_generic.png" alt="Google Play" />
          <img src="final/pharmacy.jpg" alt="Pharmacy" />
          <img src="final/accredited.png" alt="Accredited" />
        </div>
      </div>
    </div>
  );
};

export default FinalSec;