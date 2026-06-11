import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import BrandLogo from "../components/BrandLogo";
import ThemeToggle from "../components/ThemeToggle";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");
      setSuccess("");

      const res = await API.post("/auth/register", formData);

      localStorage.setItem("venuevista_token", res.data.token);
      localStorage.setItem("venuevista_user", JSON.stringify(res.data.user));

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/home");
      }, 500);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Registration failed. Check backend URL, CORS, and database."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-topbar">
        <BrandLogo />

        <div className="auth-top-actions">
          <ThemeToggle />

          <Link to="/" className="auth-nav-link">
            Home
          </Link>

          <Link to="/login" className="auth-nav-button">
            Login
          </Link>
        </div>
      </div>

      <div className="auth-layout">
        <section className="auth-left-panel">
          <span className="auth-badge">Join VenueVista</span>

          <h1>Create your premium booking account.</h1>

          <p>
            Book hotels, cafes, restaurants, celebrations, vacation stays, food
            pre-orders, reminders, payments, and event experiences from one
            modern platform.
          </p>

          <div className="auth-benefits">
            <div>
              <span>🏨</span>
              <p>Hotel room stays</p>
            </div>

            <div>
              <span>☕</span>
              <p>Cafe reservations</p>
            </div>

            <div>
              <span>🍽️</span>
              <p>Restaurant bookings</p>
            </div>

            <div>
              <span>🎂</span>
              <p>Celebration planning</p>
            </div>
          </div>
        </section>

        <section className="premium-auth-card">
          <div className="auth-card-header">
            <h2>Create Account</h2>
            <p>Start planning dining, celebrations, stays, and surprises.</p>
          </div>

          {message && <div className="message error-message">{message}</div>}
          {success && <div className="message">{success}</div>}

          <form onSubmit={handleRegister} className="auth-form">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              minLength="6"
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="auth-bottom-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </section>
      </div>
    </div>
  );
}

export default Register;