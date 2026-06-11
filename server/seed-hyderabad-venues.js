require("dotenv").config();
const pool = require("./db");

async function seedHyderabadVenues() {
  try {
    console.log("Connected DB:");
    console.log("DB_HOST:", process.env.DB_HOST);
    console.log("DB_NAME:", process.env.DB_NAME);
    console.log("DATABASE_URL exists:", process.env.DATABASE_URL ? "YES" : "NO");

    await pool.query(`
      ALTER TABLE venues
      DROP CONSTRAINT IF EXISTS venues_type_check;

      ALTER TABLE venues
      ADD CONSTRAINT venues_type_check
      CHECK (
        type IN (
          'restaurant',
          'hotel',
          'cafe',
          'vacation_stay',
          'banquet',
          'activity_place'
        )
      );
    `);

    await pool.query(`
      INSERT INTO venues
      (name, location, city, description, image_url, type, capacity, price_range, rating)
      VALUES
      (
        'Taj Krishna Hyderabad',
        'Road No. 1, Banjara Hills',
        'Hyderabad',
        'Luxury 5-star hotel stay option for premium rooms, business travel, family stay, events, and fine dining experiences.',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        'hotel',
        350,
        '₹₹₹₹',
        4.7
      ),
      (
        'Taj Deccan Hyderabad',
        'Banjara Hills',
        'Hyderabad',
        'Premium hotel stay with rooms, dining, business meetings, family stay, and event booking options.',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80',
        'hotel',
        300,
        '₹₹₹₹',
        4.6
      ),
      (
        'Park Hyatt Hyderabad',
        'Banjara Hills',
        'Hyderabad',
        'Luxury hotel for rooms, corporate stays, events, fine dining, and premium hospitality bookings.',
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
        'hotel',
        280,
        '₹₹₹₹',
        4.6
      ),
      (
        'Taj Falaknuma Palace Hyderabad',
        'Falaknuma',
        'Hyderabad',
        'Palace-style vacation stay experience with luxury rooms, heritage ambience, dining, celebrations, and premium event hosting.',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        'vacation_stay',
        220,
        '₹₹₹₹₹',
        4.8
      ),
      (
        'Radisson Blu Plaza Hotel Hyderabad Banjara Hills',
        'Banjara Hills',
        'Hyderabad',
        'Hotel room booking option for family stays, business trips, events, dining, and celebrations.',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80',
        'hotel',
        260,
        '₹₹₹',
        4.4
      ),
      (
        'Lemon Tree Premier HITEC City Hyderabad',
        'HITEC City',
        'Hyderabad',
        'Modern hotel stay near IT hub with room booking, business meetings, corporate dining, and comfortable vacation stays.',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
        'hotel',
        240,
        '₹₹₹',
        4.3
      ),
      (
        'Conçu Banjara Hills',
        'Banjara Hills',
        'Hyderabad',
        'Popular cafe-style venue for desserts, coffee, celebrations, casual meetups, and small group bookings.',
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
        'cafe',
        80,
        '₹₹₹',
        4.6
      ),
      (
        'Lamakaan Hyderabad',
        'Banjara Hills',
        'Hyderabad',
        'Cultural cafe and community space suitable for casual meetups, small events, discussions, and creative gatherings.',
        'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80',
        'cafe',
        120,
        '₹₹',
        4.5
      ),
      (
        'Churrolto Banjara Hills',
        'Banjara Hills',
        'Hyderabad',
        'Cafe and dessert place for casual food, desserts, birthday meetups, coffee dates, and small celebrations.',
        'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=80',
        'cafe',
        75,
        '₹₹',
        4.4
      ),
      (
        'Hyatt Hyderabad Gachibowli',
        'Gachibowli',
        'Hyderabad',
        'Vacation stay and premium room booking option with resort-style ambience, dining, activities, and business facilities.',
        'https://images.unsplash.com/photo-1501117716987-c8e1ecb210e9?auto=format&fit=crop&w=1200&q=80',
        'vacation_stay',
        300,
        '₹₹₹₹',
        4.5
      ),
      (
        'Mekong Hyderabad',
        'Begumpet',
        'Hyderabad',
        'Premium Asian restaurant experience for fine dining, birthdays, family dinners, and corporate meals.',
        'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80',
        'restaurant',
        160,
        '₹₹₹₹',
        4.6
      ),
      (
        'Tre-Forni Restaurant And Bar',
        'Park Hyatt, Banjara Hills',
        'Hyderabad',
        'Italian restaurant and bar option for premium dining, date nights, birthday dinners, and event bookings.',
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
        'restaurant',
        140,
        '₹₹₹₹',
        4.7
      ),
      (
        'Dakshin Hyderabad',
        'Begumpet',
        'Hyderabad',
        'Fine dining South Indian restaurant option for family dining, celebrations, and premium food experiences.',
        'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80',
        'restaurant',
        150,
        '₹₹₹₹',
        4.6
      );
    `);

    const result = await pool.query(`
      SELECT id, name, type, location, city, rating
      FROM venues
      ORDER BY id DESC;
    `);

    console.log("VENUES NOW:");
    console.table(result.rows);

    console.log("Hyderabad venues inserted successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:");
    console.error(error.message);
    process.exit(1);
  }
}

seedHyderabadVenues();