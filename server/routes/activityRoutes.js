const express = require("express");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* GET ALL ACTIVITIES */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id,
        name,
        description,
        category,
        price
       FROM activities
       ORDER BY id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("GET ACTIVITIES ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch activities",
      error: error.message
    });
  }
});

/* ADD ACTIVITY */
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, description, category, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Activity name and price are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO activities
      (name, description, category, price)
      VALUES ($1,$2,$3,$4)
      RETURNING *`,
      [name, description || "", category || "", price]
    );

    res.status(201).json({
      message: "Activity added successfully",
      activity: result.rows[0]
    });
  } catch (error) {
    console.error("ADD ACTIVITY ERROR:", error.message);

    res.status(500).json({
      message: "Failed to add activity",
      error: error.message
    });
  }
});

/* UPDATE ACTIVITY */
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { name, description, category, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Activity name and price are required"
      });
    }

    const result = await pool.query(
      `UPDATE activities
       SET
        name = $1,
        description = $2,
        category = $3,
        price = $4
       WHERE id = $5
       RETURNING *`,
      [name, description || "", category || "", price, req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Activity not found"
      });
    }

    res.json({
      message: "Activity updated successfully",
      activity: result.rows[0]
    });
  } catch (error) {
    console.error("UPDATE ACTIVITY ERROR:", error.message);

    res.status(500).json({
      message: "Failed to update activity",
      error: error.message
    });
  }
});

/* DELETE ACTIVITY */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM activities WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Activity not found"
      });
    }

    res.json({
      message: "Activity deleted successfully"
    });
  } catch (error) {
    console.error("DELETE ACTIVITY ERROR:", error.message);

    res.status(500).json({
      message: "Failed to delete activity",
      error: error.message
    });
  }
});

module.exports = router;