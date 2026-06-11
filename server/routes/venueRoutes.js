const express = require("express");
const { body, validationResult } = require("express-validator");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { city, type, search } = req.query;

    let sql = "SELECT * FROM venues WHERE 1=1";
    const values = [];
    let index = 1;

    if (city) {
      sql += ` AND city ILIKE $${index}`;
      values.push(`%${city}%`);
      index++;
    }

    if (type) {
      sql += ` AND type = $${index}`;
      values.push(type);
      index++;
    }

    if (search) {
      sql += ` AND (name ILIKE $${index} OR location ILIKE $${index} OR description ILIKE $${index})`;
      values.push(`%${search}%`);
      index++;
    }

    sql += " ORDER BY rating DESC";

    const result = await pool.query(sql, values);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM venues WHERE id = $1", [
      req.params.id
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Venue not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.post(
  "/",
  protect,
  adminOnly,
  [
    body("name").notEmpty().withMessage("Venue name is required"),
    body("location").notEmpty().withMessage("Location is required"),
    body("city").notEmpty().withMessage("City is required")
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
      }

      const {
        name,
        location,
        city,
        description,
        image_url,
        type,
        capacity,
        price_range,
        rating
      } = req.body;

      await pool.query(
        `INSERT INTO venues 
        (name, location, city, description, image_url, type, capacity, price_range, rating)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
        [
          name,
          location,
          city,
          description,
          image_url,
          type || "restaurant",
          capacity || 0,
          price_range,
          rating || 4.0
        ]
      );

      res.status(201).json({ message: "Venue added successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const {
      name,
      location,
      city,
      description,
      image_url,
      type,
      capacity,
      price_range,
      rating
    } = req.body;

    await pool.query(
      `UPDATE venues 
       SET name=$1, location=$2, city=$3, description=$4, image_url=$5, type=$6, capacity=$7, price_range=$8, rating=$9
       WHERE id=$10`,
      [
        name,
        location,
        city,
        description,
        image_url,
        type,
        capacity,
        price_range,
        rating,
        req.params.id
      ]
    );

    res.json({ message: "Venue updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    await pool.query("DELETE FROM venues WHERE id = $1", [req.params.id]);
    res.json({ message: "Venue deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;