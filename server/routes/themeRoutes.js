const express = require("express");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* GET ALL THEMES */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id,
        name,
        event_type,
        description,
        price,
        image_url
       FROM decoration_themes
       ORDER BY id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("GET THEMES ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch themes",
      error: error.message
    });
  }
});

/* ADD THEME */
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, event_type, description, price, image_url } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Theme name and price are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO decoration_themes
      (name, event_type, description, price, image_url)
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *`,
      [
        name,
        event_type || "birthday",
        description || "",
        price,
        image_url || ""
      ]
    );

    res.status(201).json({
      message: "Theme added successfully",
      theme: result.rows[0]
    });
  } catch (error) {
    console.error("ADD THEME ERROR:", error.message);

    res.status(500).json({
      message: "Failed to add theme",
      error: error.message
    });
  }
});

/* UPDATE THEME */
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { name, event_type, description, price, image_url } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Theme name and price are required"
      });
    }

    const result = await pool.query(
      `UPDATE decoration_themes
       SET
        name = $1,
        event_type = $2,
        description = $3,
        price = $4,
        image_url = $5
       WHERE id = $6
       RETURNING *`,
      [
        name,
        event_type || "birthday",
        description || "",
        price,
        image_url || "",
        req.params.id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Theme not found"
      });
    }

    res.json({
      message: "Theme updated successfully",
      theme: result.rows[0]
    });
  } catch (error) {
    console.error("UPDATE THEME ERROR:", error.message);

    res.status(500).json({
      message: "Failed to update theme",
      error: error.message
    });
  }
});

/* DELETE THEME */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM decoration_themes WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Theme not found"
      });
    }

    res.json({
      message: "Theme deleted successfully"
    });
  } catch (error) {
    console.error("DELETE THEME ERROR:", error.message);

    res.status(500).json({
      message: "Failed to delete theme",
      error: error.message
    });
  }
});

module.exports = router;