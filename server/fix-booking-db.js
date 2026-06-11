require("dotenv").config();
const pool = require("./db");

async function fixBookingDB() {
  try {
    console.log("Connected DB config:");
    console.log("DB_NAME:", process.env.DB_NAME);
    console.log("DB_HOST:", process.env.DB_HOST);

    await pool.query(`
      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS payment_status VARCHAR(30) DEFAULT 'pending';

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'demo_online';

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS payment_id VARCHAR(100);

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS total_amount NUMERIC(10,2) DEFAULT 0;

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS stealth_title VARCHAR(100) DEFAULT 'Private Booking';

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS cake_id INTEGER;

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS theme_id INTEGER;

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS activity_id INTEGER;

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS stealth_mode BOOLEAN DEFAULT false;

      ALTER TABLE bookings
      ADD COLUMN IF NOT EXISTS stealth_pin_hash TEXT;
    `);

    const result = await pool.query(`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = 'bookings'
      ORDER BY ordinal_position;
    `);

    console.log("BOOKINGS TABLE COLUMNS:");
    console.table(result.rows);

    console.log("Booking database fixed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Booking database fix failed:");
    console.error(error.message);
    process.exit(1);
  }
}

fixBookingDB();