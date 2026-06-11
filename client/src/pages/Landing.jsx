import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import ThemeToggle from "../components/ThemeToggle";

function Landing() {
  return (
    <div className="landing-page">
      <nav className="premium-navbar">
        <BrandLogo />

        <div className="nav-actions">
          <a href="#features" className="nav-link">
            Features
          </a>

          <a href="#workflow" className="nav-link">
            Workflow
          </a>

          <ThemeToggle />

          <Link to="/login" className="nav-link">
            Login
          </Link>

          <Link to="/register" className="nav-button">
            Get Started
          </Link>
        </div>
      </nav>

      <section className="premium-hero">
        <div className="premium-hero-left">
          <span className="hero-badge">Hyderabad Premium Booking Platform</span>

          <h1>
            Book hotels, cafes, restaurants, and events with a premium
            experience.
          </h1>

          <p>
            VenueVista is a modern hospitality booking platform for hotel stays,
            cafes, restaurants, birthdays, corporate events, vacation stays, food
            pre-orders, reminders, payments, and complete event management.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-cta">
              Start Booking
            </Link>

            <Link to="/login" className="secondary-cta">
              Login
            </Link>
          </div>

          <div className="trust-strip">
            <div>
              <h3>15+</h3>
              <p>Venue Types</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Booking Access</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Digital Workflow</p>
            </div>
          </div>
        </div>

        <div className="premium-hero-right">
          <div className="hero-showcase-card">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80"
              alt="Premium hotel room"
            />

            <div className="hero-showcase-content">
              <span>Premium Stay</span>
              <h3>Luxury Hotel Room Booking</h3>
              <p>Rooms • Food • Reminders • Payments</p>
            </div>
          </div>

          <div className="mini-showcase-card showcase-one">
            <h4>☕ Cafe Meetups</h4>
            <p>Reserve tables instantly</p>
          </div>

          <div className="mini-showcase-card showcase-two">
            <h4>🎂 Celebrations</h4>
            <p>Cakes, themes and privacy mode</p>
          </div>

          <div className="mini-showcase-card showcase-three">
            <h4>📊 Admin Reports</h4>
            <p>Bookings, revenue and users</p>
          </div>
        </div>
      </section>

      <section className="client-logo-section">
        <p>Designed for professional hospitality and event businesses</p>

        <div className="client-logo-row">
          <span>Hotels</span>
          <span>Cafes</span>
          <span>Restaurants</span>
          <span>Events</span>
          <span>Corporate</span>
        </div>
      </section>

      <section className="feature-section" id="features">
        <div className="section-title">
          <span>Platform Features</span>

          <h2>Everything stakeholders expect in a serious booking product</h2>

          <p>
            The system is built for customers, admins, venue owners, and
            business stakeholders with clean booking flow and professional
            management features.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card premium-feature">
            <div className="feature-icon">🏨</div>
            <h3>Hotel Room Booking</h3>
            <p>
              Customers can book hotel rooms, premium stays, family stays, and
              business stays with a smooth digital flow.
            </p>
          </div>

          <div className="feature-card premium-feature">
            <div className="feature-icon">☕</div>
            <h3>Cafe Reservations</h3>
            <p>
              Cafes can accept table reservations for casual meetups, dates,
              birthdays, and small group bookings.
            </p>
          </div>

          <div className="feature-card premium-feature">
            <div className="feature-icon">🍽️</div>
            <h3>Restaurant Dining</h3>
            <p>
              Users can view venues, check packages, pre-order food, and manage
              complete table bookings.
            </p>
          </div>

          <div className="feature-card premium-feature">
            <div className="feature-icon">🎂</div>
            <h3>Celebration Planning</h3>
            <p>
              Add cakes, themes, activities, event notes, payment status,
              reminders, and stealth surprise mode.
            </p>
          </div>

          <div className="feature-card premium-feature">
            <div className="feature-icon">🔔</div>
            <h3>Smart Reminders</h3>
            <p>
              Morning reminders, 15-minute reminders, confirmation requirement,
              and customer notes.
            </p>
          </div>

          <div className="feature-card premium-feature">
            <div className="feature-icon">📊</div>
            <h3>Admin Dashboard</h3>
            <p>
              Admin can manage venues, menu, bookings, users, payments, reports,
              charts, and operational data.
            </p>
          </div>
        </div>
      </section>

      <section className="workflow-section" id="workflow">
        <div className="workflow-card premium-workflow-card">
          <span>Business Workflow</span>

          <h2>From discovery to booking confirmation in one platform</h2>

          <div className="workflow-grid">
            <div>
              <h3>01</h3>
              <p>Customer explores hotels, cafes, restaurants, and venues.</p>
            </div>

            <div>
              <h3>02</h3>
              <p>Customer selects date, time, guests, food, cakes, and themes.</p>
            </div>

            <div>
              <h3>03</h3>
              <p>System stores payment, reminders, booking status, and notes.</p>
            </div>

            <div>
              <h3>04</h3>
              <p>Admin manages bookings, users, reports, and business actions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="stakeholder-section">
        <div>
          <span>Stakeholder Ready</span>
          <h2>Built to look like a real product, not a student demo.</h2>
          <p>
            VenueVista has a premium logo, clean user journey, modern color
            system, responsive design, admin controls, reports, and a polished
            hospitality-focused interface suitable for presentations and company
            discussions.
          </p>
        </div>

        <Link to="/register">
          <button type="button">Launch Demo</button>
        </Link>
      </section>

      <footer className="landing-footer">
        <BrandLogo />
        <p>Unified Hospitality, Stay & Event Booking Platform</p>
      </footer>
    </div>
  );
}

export default Landing;