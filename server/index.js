const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const venueRoutes = require("./routes/venueRoutes");
const menuRoutes = require("./routes/menuRoutes");
const cakeRoutes = require("./routes/cakeRoutes");
const themeRoutes = require("./routes/themeRoutes");
const activityRoutes = require("./routes/activityRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(helmet());

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  process.env.CLIENT_URL
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true
  })
);

app.use(express.json({ limit: "1mb" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: { message: "Too many login/register attempts. Try again later." }
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 500,
  message: { message: "Too many API requests. Try again later." }
});

app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/venues", apiLimiter, venueRoutes);
app.use("/api/menu", apiLimiter, menuRoutes);
app.use("/api/cakes", apiLimiter, cakeRoutes);
app.use("/api/themes", apiLimiter, themeRoutes);
app.use("/api/activities", apiLimiter, activityRoutes);
app.use("/api/bookings", apiLimiter, bookingRoutes);
app.use("/api/admin", apiLimiter, adminRoutes);

app.get("/", (req, res) => {
  res.json({ message: "VenueVista API running securely with PostgreSQL" });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((error, req, res, next) => {
  console.error("SERVER ERROR:", error.message);
  res.status(500).json({
    message: "Server error",
    error: error.message
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`VenueVista server running on http://localhost:${PORT}`);
});