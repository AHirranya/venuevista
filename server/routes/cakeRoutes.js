const express = require("express");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* GET ALL CAKES */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id,
        name,
        flavor,
        weight,
        price,
        image_url
       FROM cakes
       ORDER BY id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("GET CAKES ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch cakes",
      error: error.message
    });
  }
});

/* ADD CAKE */
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, flavor, weight, price, image_url } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Cake name and price are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO cakes
      (name, flavor, weight, price, image_url)
      VALUES ($1,$2,$3,$4,$5)
      RETURNING *`,
      [name, flavor || "", weight || "", price, image_url || ""]
    );

    res.status(201).json({
      message: "Cake added successfully",
      cake: result.rows[0]
    });
  } catch (error) {
    console.error("ADD CAKE ERROR:", error.message);

    res.status(500).json({
      message: "Failed to add cake",
      error: error.message
    });
  }
});

/* UPDATE CAKE */
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { name, flavor, weight, price, image_url } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        message: "Cake name and price are required"
      });
    }

    const result = await pool.query(
      `UPDATE cakes
       SET
        name = $1,
        flavor = $2,
        weight = $3,
        price = $4,
        image_url = $5
       WHERE id = $6
       RETURNING *`,
      [name, flavor || "", weight || "", price, image_url || "", req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Cake not found"
      });
    }

    res.json({
      message: "Cake updated successfully",
      cake: result.rows[0]
    });
  } catch (error) {
    console.error("UPDATE CAKE ERROR:", error.message);

    res.status(500).json({
      message: "Failed to update cake",
      error: error.message
    });
  }
});

/* DELETE CAKE */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM cakes WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Cake not found"
      });
    }

    res.json({
      message: "Cake deleted successfully"
    });
  } catch (error) {
    console.error("DELETE CAKE ERROR:", error.message);

    res.status(500).json({
      message: "Failed to delete cake",
      error: error.message
    });
  }
});

module.exports = router;