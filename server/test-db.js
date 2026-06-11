require("dotenv").config();
const pool = require("./db");

async function testDB() {
  try {
    const dbResult = await pool.query(
      "SELECT current_database(), current_user"
    );

    console.log("DATABASE CONNECTION OK:");
    console.log(dbResult.rows);

    const tableResult = await pool.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'"
    );

    console.log("TABLES:");
    console.log(tableResult.rows);

    process.exit(0);
  } catch (error) {
    console.error("DATABASE ERROR:");
    console.error(error.message);
    process.exit(1);
  }
}

testDB();