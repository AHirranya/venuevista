require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("./db");

async function resetAdmin() {
  try {
    const email = "admin@venuevista.com";
    const password = "admin123";
    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      `
      INSERT INTO users (name, email, password, role)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (email)
      DO UPDATE SET 
        password = EXCLUDED.password,
        role = EXCLUDED.role
      `,
      ["Admin", email, hashedPassword, "admin"]
    );

    console.log("Admin reset successful");
    console.log("Email:", email);
    console.log("Password:", password);

    process.exit(0);
  } catch (error) {
    console.error("Admin reset failed:");
    console.error(error.message);
    process.exit(1);
  }
}

resetAdmin();