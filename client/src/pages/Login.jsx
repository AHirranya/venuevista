import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";
import BrandLogo from "../components/BrandLogo";
import ThemeToggle from "../components/ThemeToggle";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const res = await API.post("/auth/login", formData);

      localStorage.setItem("venuevista_token", res.data.token);
      localStorage.setItem("venuevista_user", JSON.stringify(res.data.user));

      if (res.data.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/home");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Login failed. Check backend URL, CORS, and database."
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

          <Link to="/register" className="auth-nav-button">
            Register
          </Link>
        </div>
      </div>

      <div className="auth-layout">
        <section className="auth-left-panel">
          <span className="auth-badge">Welcome Back</span>

          <h1>Login to manage your complete booking journey.</h1>

          <p>
            Continue booking hotels, cafes, restaurants, birthdays, corporate
            outings, vacation stays, payments, reminders, and food pre-orders.
          </p>

          <div className="auth-benefits">
            <div>
              <span>🔐</span>
              <p>Secure login</p>
            </div>

            <div>
              <span>📍</span>
              <p>Explore venues</p>
            </div>

            <div>
              <span>📅</span>
              <p>Manage bookings</p>
            </div>

            <div>
              <span>📊</span>
              <p>Admin dashboard</p>
            </div>
          </div>
        </section>

        <section className="premium-auth-card">
          <div className="auth-card-header">
            <h2>Login</h2>
            <p>Access your VenueVista account.</p>
          </div>

          {message && <div className="message error-message">{message}</div>}

          <form onSubmit={handleLogin} className="auth-form">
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
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="demo-login-box">
            <h4>Demo Accounts</h4>
            <p>Customer: user@demo.com / user123</p>
            <p>Admin: admin@venuevista.com / admin123</p>
          </div>

          <p className="auth-bottom-text">
            New to VenueVista? <Link to="/register">Create account</Link>
          </p>
        </section>
      </div>
    </div>
  );
}

export default Login;