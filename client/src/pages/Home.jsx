import { Link, useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import ThemeToggle from "../components/ThemeToggle";

function Home() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("venuevista_user") || "null");

  const logout = () => {
    localStorage.removeItem("venuevista_token");
    localStorage.removeItem("venuevista_user");
    navigate("/login");
  };

  return (
    <div className="page">
      <div className="premium-app-navbar">
        <BrandLogo />

        <div className="customer-nav-actions">
          <ThemeToggle />

          <Link to="/venues">Explore Venues</Link>

          <Link to="/my-bookings">My Bookings</Link>

          <button type="button" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      <section className="customer-hero premium-customer-hero">
        <div className="customer-hero-content">
          <span className="hero-badge">Welcome, {user?.name || "Guest"}</span>

          <h1>Your premium venue booking dashboard.</h1>

          <p>
            Book hotel rooms, cafes, restaurants, celebrations, vacation stays,
            food pre-orders, reminders, payments, and private surprise bookings
            from one polished platform.
          </p>

          <div className="hero-buttons">
            <Link to="/venues" className="primary-cta">
              Explore Venues
            </Link>

            <Link to="/my-bookings" className="secondary-cta">
              View My Bookings
            </Link>
          </div>
        </div>

        <div className="customer-hero-panel">
          <div className="quick-book-card premium-quick-card">
            <h3>Quick Booking</h3>

            <div className="quick-row">
              <span>🏨</span>
              <div>
                <h4>Hotel Room Stay</h4>
                <p>Premium rooms and business stays.</p>
              </div>
            </div>

            <div className="quick-row">
              <span>☕</span>
              <div>
                <h4>Cafe Reservation</h4>
                <p>Coffee meetups and small celebrations.</p>
              </div>
            </div>

            <div className="quick-row">
              <span>🍽️</span>
              <div>
                <h4>Restaurant Dining</h4>
                <p>Table bookings and food pre-orders.</p>
              </div>
            </div>

            <div className="quick-row">
              <span>🎂</span>
              <div>
                <h4>Celebration Booking</h4>
                <p>Cakes, themes, activities, and privacy mode.</p>
              </div>
            </div>

            <Link to="/venues">
              <button type="button">Start Booking</button>
            </Link>
          </div>
        </div>
      </section>

      <section className="home-category-section">
        <div className="section-title">
          <span>Choose Category</span>
          <h2>Book everything from one premium dashboard</h2>
          <p>
            A clean customer experience for hotels, cafes, restaurants,
            celebrations, corporate outings, and vacation stays.
          </p>
        </div>

        <div className="home-category-grid">
          <Link to="/venues" className="home-category-card hotel-card">
            <div className="home-category-icon">🏨</div>
            <h3>Hotel Room Booking</h3>
            <p>
              Book premium Hyderabad hotels for business trips, couple stays,
              family stays, and events.
            </p>
          </Link>

          <Link to="/venues" className="home-category-card vacation-card">
            <div className="home-category-icon">🌴</div>
            <h3>Vacation Stays</h3>
            <p>
              Explore palace stays, resort-style stays, and premium room
              booking options.
            </p>
          </Link>

          <Link to="/venues" className="home-category-card cafe-card">
            <div className="home-category-icon">☕</div>
            <h3>Cafes</h3>
            <p>
              Reserve cafes for coffee dates, birthdays, casual meetings, and
              hangouts.
            </p>
          </Link>

          <Link to="/venues" className="home-category-card restaurant-card">
            <div className="home-category-icon">🍽️</div>
            <h3>Restaurants</h3>
            <p>
              Book restaurant tables, view packages, pre-order food, and manage
              dining.
            </p>
          </Link>

          <Link to="/venues" className="home-category-card celebration-card">
            <div className="home-category-icon">🎂</div>
            <h3>Celebrations</h3>
            <p>
              Plan birthdays, anniversaries, proposals, cakes, themes, and
              surprise events.
            </p>
          </Link>

          <Link to="/venues" className="home-category-card corporate-card">
            <div className="home-category-icon">🏢</div>
            <h3>Corporate Outings</h3>
            <p>
              Book team lunches, corporate events, activities, games, karaoke,
              and group experiences.
            </p>
          </Link>
        </div>
      </section>

      <section className="home-showcase-section">
        <div className="showcase-card premium-showcase-card">
          <div>
            <span>Smart Booking Flow</span>

            <h2>Professional booking flow for real business use.</h2>

            <p>
              Choose a venue, select date and guests, add menu items, choose
              cake/theme/activity, enable reminders, select payment method, and
              track booking status.
            </p>

            <Link to="/venues">
              <button type="button">Explore Now</button>
            </Link>
          </div>

          <div className="showcase-steps">
            <div>
              <h3>01</h3>
              <p>Choose venue category</p>
            </div>

            <div>
              <h3>02</h3>
              <p>Add food, cake, theme, activity</p>
            </div>

            <div>
              <h3>03</h3>
              <p>Set reminders and payment</p>
            </div>

            <div>
              <h3>04</h3>
              <p>Track booking status</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;