const express = require("express");
const bcrypt = require("bcryptjs");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* CREATE BOOKING */
router.post("/", protect, async (req, res) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const {
      venue_id,
      booking_type,
      event_type,
      booking_date,
      booking_time,
      guests,
      cake_id,
      theme_id,
      activity_id,
      stealth_mode,
      stealth_pin,
      food_items,
      total_amount,
      payment_status,
      payment_method,
      payment_id,
      morning_reminder,
      reminder_15min,
      confirmation_required,
      customer_note
    } = req.body;

    if (!venue_id || !booking_date || !booking_time || !guests) {
      return res.status(400).json({
        message: "Venue, date, time, and guests are required"
      });
    }

    let stealthPinHash = null;

    if (stealth_mode && stealth_pin) {
      stealthPinHash = await bcrypt.hash(stealth_pin, 10);
    }

    const bookingResult = await client.query(
      `INSERT INTO bookings
      (
        user_id,
        venue_id,
        booking_type,
        event_type,
        booking_date,
        booking_time,
        guests,
        cake_id,
        theme_id,
        activity_id,
        stealth_mode,
        stealth_pin_hash,
        stealth_title,
        total_amount,
        payment_status,
        payment_method,
        payment_id,
        status,
        morning_reminder,
        reminder_15min,
        confirmation_required,
        customer_note
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)
      RETURNING *`,
      [
        req.user.id,
        venue_id,
        booking_type || "regular",
        event_type || null,
        booking_date,
        booking_time,
        guests,
        cake_id || null,
        theme_id || null,
        activity_id || null,
        stealth_mode || false,
        stealthPinHash,
        stealth_mode ? "Private Booking" : null,
        total_amount || 0,
        payment_status || "pending",
        payment_method || "demo",
        payment_id || null,
        "pending",
        morning_reminder !== undefined ? morning_reminder : true,
        reminder_15min !== undefined ? reminder_15min : true,
        confirmation_required !== undefined ? confirmation_required : true,
        customer_note || ""
      ]
    );

    const booking = bookingResult.rows[0];

    if (Array.isArray(food_items) && food_items.length > 0) {
      for (const item of food_items) {
        await client.query(
          `INSERT INTO booking_food_items
          (booking_id, menu_item_id, quantity, price)
          VALUES ($1, $2, $3, $4)`,
          [
            booking.id,
            item.menu_item_id,
            item.quantity || 1,
            item.price || 0
          ]
        );
      }
    }

    await client.query("COMMIT");

    res.status(201).json({
      message: "Booking created successfully",
      booking
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("BOOKING CREATE ERROR:", error);

    res.status(500).json({
      message: "Booking failed",
      error: error.message
    });
  } finally {
    client.release();
  }
});

/* USER BOOKINGS */
router.get("/my", protect, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        b.*,
        v.name AS venue_name,
        v.location AS venue_location,
        v.city AS venue_city
       FROM bookings b
       JOIN venues v ON b.venue_id = v.id
       WHERE b.user_id = $1
       ORDER BY b.id DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("MY BOOKINGS ERROR:", error);

    res.status(500).json({
      message: "Failed to load bookings",
      error: error.message
    });
  }
});

/* ADMIN ALL BOOKINGS */
router.get("/admin/all", protect, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        b.*,
        u.name AS customer_name,
        u.email AS customer_email,
        v.name AS venue_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN venues v ON b.venue_id = v.id
       ORDER BY b.id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("ADMIN BOOKINGS ERROR:", error);

    res.status(500).json({
      message: "Failed to load admin bookings",
      error: error.message
    });
  }
});

/* UPDATE BOOKING STATUS */
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = [
      "pending",
      "accepted",
      "rejected",
      "completed",
      "cancelled"
    ];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status"
      });
    }

    await pool.query("UPDATE bookings SET status = $1 WHERE id = $2", [
      status,
      req.params.id
    ]);

    res.json({
      message: "Booking status updated successfully"
    });
  } catch (error) {
    console.error("BOOKING STATUS ERROR:", error);

    res.status(500).json({
      message: "Failed to update booking status",
      error: error.message
    });
  }
});

/* UPDATE PAYMENT STATUS */
router.put("/:id/payment", protect, adminOnly, async (req, res) => {
  try {
    const { payment_status } = req.body;

    const allowedPaymentStatus = ["pending", "paid", "failed", "refunded"];

    if (!allowedPaymentStatus.includes(payment_status)) {
      return res.status(400).json({
        message: "Invalid payment status"
      });
    }

    await pool.query(
      "UPDATE bookings SET payment_status = $1 WHERE id = $2",
      [payment_status, req.params.id]
    );

    res.json({
      message: "Payment status updated successfully"
    });
  } catch (error) {
    console.error("PAYMENT STATUS ERROR:", error);

    res.status(500).json({
      message: "Failed to update payment status",
      error: error.message
    });
  }
});

/* CANCEL BOOKING BY USER */
router.put("/:id/cancel", protect, async (req, res) => {
  try {
    await pool.query(
      "UPDATE bookings SET status = 'cancelled' WHERE id = $1 AND user_id = $2",
      [req.params.id, req.user.id]
    );

    res.json({
      message: "Booking cancelled successfully"
    });
  } catch (error) {
    console.error("CANCEL BOOKING ERROR:", error);

    res.status(500).json({
      message: "Failed to cancel booking",
      error: error.message
    });
  }
});

module.exports = router;