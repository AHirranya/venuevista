const express = require("express");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* ADMIN STATS */
router.get("/stats", protect, adminOnly, async (req, res) => {
  try {
    const users = await pool.query(
      "SELECT COUNT(*) FROM users WHERE role = 'customer'"
    );

    const admins = await pool.query(
      "SELECT COUNT(*) FROM users WHERE role = 'admin'"
    );

    const venues = await pool.query("SELECT COUNT(*) FROM venues");

    const bookings = await pool.query("SELECT COUNT(*) FROM bookings");

    const pending = await pool.query(
      "SELECT COUNT(*) FROM bookings WHERE status = 'pending'"
    );

    const accepted = await pool.query(
      "SELECT COUNT(*) FROM bookings WHERE status = 'accepted'"
    );

    const completed = await pool.query(
      "SELECT COUNT(*) FROM bookings WHERE status = 'completed'"
    );

    const cancelled = await pool.query(
      "SELECT COUNT(*) FROM bookings WHERE status = 'cancelled'"
    );

    const revenue = await pool.query(
      "SELECT COALESCE(SUM(total_amount), 0) AS total FROM bookings WHERE status != 'cancelled'"
    );

    res.json({
      total_users: Number(users.rows[0].count),
      total_admins: Number(admins.rows[0].count),
      total_venues: Number(venues.rows[0].count),
      total_bookings: Number(bookings.rows[0].count),
      pending_bookings: Number(pending.rows[0].count),
      accepted_bookings: Number(accepted.rows[0].count),
      completed_bookings: Number(completed.rows[0].count),
      cancelled_bookings: Number(cancelled.rows[0].count),
      total_revenue: Number(revenue.rows[0].total)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* GET ALL USERS */
router.get("/users", protect, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id,
        name,
        email,
        role,
        created_at
       FROM users
       ORDER BY created_at DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* DELETE USER */
router.delete("/users/:id", protect, adminOnly, async (req, res) => {
  try {
    const userId = req.params.id;

    if (Number(userId) === Number(req.user.id)) {
      return res.status(400).json({
        message: "You cannot delete your own admin account"
      });
    }

    await pool.query("DELETE FROM users WHERE id = $1", [userId]);

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete user" });
  }
});

/* CHANGE USER ROLE */
router.put("/users/:id/role", protect, adminOnly, async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;

    const allowedRoles = ["customer", "admin"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    await pool.query("UPDATE users SET role = $1 WHERE id = $2", [
      role,
      userId
    ]);

    res.json({ message: "User role updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update user role" });
  }
});

/* FULL REPORTS */
router.get("/reports", protect, adminOnly, async (req, res) => {
  try {
    const bookingTypes = await pool.query(
      `SELECT booking_type, COUNT(*) AS count
       FROM bookings
       GROUP BY booking_type
       ORDER BY count DESC`
    );

    const bookingStatus = await pool.query(
      `SELECT status, COUNT(*) AS count
       FROM bookings
       GROUP BY status
       ORDER BY count DESC`
    );

    const popularVenues = await pool.query(
      `SELECT 
        v.id,
        v.name,
        v.city,
        COUNT(b.id) AS total_bookings
       FROM venues v
       LEFT JOIN bookings b ON v.id = b.venue_id
       GROUP BY v.id, v.name, v.city
       ORDER BY total_bookings DESC
       LIMIT 10`
    );

    const revenueByVenue = await pool.query(
      `SELECT 
        v.name,
        COALESCE(SUM(b.total_amount), 0) AS revenue
       FROM venues v
       LEFT JOIN bookings b ON v.id = b.venue_id
       GROUP BY v.name
       ORDER BY revenue DESC
       LIMIT 10`
    );

    const recentBookings = await pool.query(
      `SELECT 
        b.id,
        b.booking_type,
        b.event_type,
        b.booking_date,
        b.booking_time,
        b.guests,
        b.status,
        b.total_amount,
        u.name AS customer_name,
        v.name AS venue_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN venues v ON b.venue_id = v.id
       ORDER BY b.created_at DESC
       LIMIT 10`
    );

    res.json({
      booking_types: bookingTypes.rows,
      booking_status: bookingStatus.rows,
      popular_venues: popularVenues.rows,
      revenue_by_venue: revenueByVenue.rows,
      recent_bookings: recentBookings.rows
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load reports" });
  }
});

module.exports = router;