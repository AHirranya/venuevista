const express = require("express");
const pool = require("../db");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

/* GET ALL MENU ITEMS */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        m.id,
        m.venue_id,
        m.name,
        m.description,
        m.price,
        m.category,
        m.image_url,
        m.is_available,
        v.name AS venue_name
       FROM menu_items m
       LEFT JOIN venues v ON m.venue_id = v.id
       ORDER BY m.id DESC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("GET MENU ITEMS ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch menu items",
      error: error.message
    });
  }
});

/* GET MENU ITEMS BY VENUE */
router.get("/venue/:venueId", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        id,
        venue_id,
        name,
        description,
        price,
        category,
        image_url,
        is_available
       FROM menu_items
       WHERE venue_id = $1
       ORDER BY id DESC`,
      [req.params.venueId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("GET VENUE MENU ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch venue menu",
      error: error.message
    });
  }
});

/* ADD MENU ITEM */
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const {
      venue_id,
      name,
      description,
      price,
      category,
      image_url,
      is_available
    } = req.body;

    if (!venue_id || !name || !price) {
      return res.status(400).json({
        message: "Venue, item name, and price are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO menu_items
      (
        venue_id,
        name,
        description,
        price,
        category,
        image_url,
        is_available
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [
        venue_id,
        name,
        description || "",
        price,
        category || "",
        image_url || "",
        is_available !== undefined ? is_available : true
      ]
    );

    res.status(201).json({
      message: "Menu item added successfully",
      menu_item: result.rows[0]
    });
  } catch (error) {
    console.error("ADD MENU ITEM ERROR:", error.message);

    res.status(500).json({
      message: "Failed to add menu item",
      error: error.message
    });
  }
});

/* UPDATE MENU ITEM */
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const {
      venue_id,
      name,
      description,
      price,
      category,
      image_url,
      is_available
    } = req.body;

    if (!venue_id || !name || !price) {
      return res.status(400).json({
        message: "Venue, item name, and price are required"
      });
    }

    const result = await pool.query(
      `UPDATE menu_items
       SET
        venue_id = $1,
        name = $2,
        description = $3,
        price = $4,
        category = $5,
        image_url = $6,
        is_available = $7
       WHERE id = $8
       RETURNING *`,
      [
        venue_id,
        name,
        description || "",
        price,
        category || "",
        image_url || "",
        is_available !== undefined ? is_available : true,
        req.params.id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Menu item not found"
      });
    }

    res.json({
      message: "Menu item updated successfully",
      menu_item: result.rows[0]
    });
  } catch (error) {
    console.error("UPDATE MENU ITEM ERROR:", error.message);

    res.status(500).json({
      message: "Failed to update menu item",
      error: error.message
    });
  }
});

/* DELETE MENU ITEM */
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM menu_items WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Menu item not found"
      });
    }

    res.json({
      message: "Menu item deleted successfully"
    });
  } catch (error) {
    console.error("DELETE MENU ITEM ERROR:", error.message);

    res.status(500).json({
      message: "Failed to delete menu item",
      error: error.message
    });
  }
});

module.exports = router;