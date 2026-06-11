import { Link } from "react-router-dom";

function BrandLogo() {
  return (
    <Link to="/home" className="brand-logo-wrap">
      <div className="premium-vv-logo">
        <span>V</span>
        <span>V</span>
      </div>

      <div className="brand-logo-text">
        <h2>
          Venue<span>Vista</span>
        </h2>
        <p>Premium Venue Booking Platform</p>
      </div>
    </Link>
  );
}

export default BrandLogo;