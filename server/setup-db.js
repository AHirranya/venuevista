require("dotenv").config();
const fs = require("fs");
const path = require("path");
const pool = require("./db");

async function setupDB() {
  try {
    const schemaPath = path.join(__dirname, "schema.sql");
    const sql = fs.readFileSync(schemaPath, "utf8");

    console.log("Running schema.sql...");
    await pool.query(sql);

    console.log("Database setup completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Database setup failed:");
    console.error(error.message);
    process.exit(1);
  }
}

setupDB();