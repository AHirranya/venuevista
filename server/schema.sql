CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS venues (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  location VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  description TEXT,
  image_url TEXT,
  type VARCHAR(30) DEFAULT 'restaurant' CHECK (type IN ('restaurant', 'hotel', 'banquet', 'activity_place')),
  capacity INT DEFAULT 0,
  price_range VARCHAR(50),
  rating NUMERIC(2,1) DEFAULT 4.0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS menu_items (
  id SERIAL PRIMARY KEY,
  venue_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  category VARCHAR(100),
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS cakes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  flavor VARCHAR(100),
  weight VARCHAR(50),
  price NUMERIC(10,2) NOT NULL,
  image_url TEXT
);

CREATE TABLE IF NOT EXISTS decoration_themes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  event_type VARCHAR(100),
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  image_url TEXT
);

CREATE TABLE IF NOT EXISTS activities (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  price NUMERIC(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  venue_id INT NOT NULL,
  booking_type VARCHAR(30) NOT NULL CHECK (booking_type IN ('regular', 'celebration', 'corporate', 'stealth')),
  event_type VARCHAR(100),
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  guests INT NOT NULL,
  cake_id INT NULL,
  theme_id INT NULL,
  activity_id INT NULL,
  stealth_mode BOOLEAN DEFAULT FALSE,
  stealth_title VARCHAR(150) DEFAULT 'System update complete',
  stealth_pin_hash VARCHAR(255) NULL,
  status VARCHAR(30) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'completed', 'cancelled')),
  total_amount NUMERIC(10,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE,
  FOREIGN KEY (cake_id) REFERENCES cakes(id) ON DELETE SET NULL,
  FOREIGN KEY (theme_id) REFERENCES decoration_themes(id) ON DELETE SET NULL,
  FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS booking_food_items (
  id SERIAL PRIMARY KEY,
  booking_id INT NOT NULL,
  menu_item_id INT NOT NULL,
  quantity INT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE
);

INSERT INTO users (name, email, password, role)
VALUES (
  'Admin',
  'admin@venuevista.com',
  '$2a$10$WrHTzLbBAOjUHqDyE3LQleJp76mN6VITL8r0WEedI1JgxmydqHCIS',
  'admin'
)
ON CONFLICT (email) DO NOTHING;

INSERT INTO venues 
(name, location, city, description, image_url, type, capacity, price_range, rating)
VALUES
('Ocean Pearl Restaurant', 'Banjara Hills', 'Hyderabad', 'Premium dining space for family dinners and birthdays.', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4', 'restaurant', 80, '₹₹₹', 4.6),
('Royal Orchid Banquet', 'Madhapur', 'Hyderabad', 'Elegant banquet hall for birthdays, proposals and corporate events.', 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3', 'banquet', 250, '₹₹₹₹', 4.7),
('FunZone Activity Arena', 'Gachibowli', 'Hyderabad', 'Corporate outing venue with bowling, karaoke and indoor games.', 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce', 'activity_place', 150, '₹₹', 4.5);

INSERT INTO menu_items
(venue_id, name, description, price, category, image_url, is_available)
VALUES
(1, 'Paneer Butter Masala', 'Creamy paneer curry with rich tomato gravy.', 260, 'Main Course', '', TRUE),
(1, 'Veg Biryani', 'Hyderabadi style vegetable biryani.', 220, 'Rice', '', TRUE),
(1, 'Butter Naan', 'Soft Indian bread with butter.', 55, 'Bread', '', TRUE),
(1, 'Chocolate Brownie', 'Warm brownie with chocolate sauce.', 160, 'Dessert', '', TRUE);

INSERT INTO cakes
(name, flavor, weight, price, image_url)
VALUES
('Classic Birthday Cake', 'Chocolate', '1 KG', 900, ''),
('Royal Red Velvet Cake', 'Red Velvet', '1 KG', 1200, ''),
('Photo Celebration Cake', 'Vanilla', '1.5 KG', 1500, '');

INSERT INTO decoration_themes
(name, event_type, description, price, image_url)
VALUES
('Golden Birthday Theme', 'birthday', 'Golden balloons, lights, table setup and birthday backdrop.', 2500, ''),
('Romantic Proposal Theme', 'proposal', 'Rose petals, candles, private table setup and proposal backdrop.', 4000, ''),
('Corporate Premium Theme', 'corporate', 'Professional table setup with projector and branding space.', 3500, '');

INSERT INTO activities
(name, description, category, price)
VALUES
('Karaoke Night', 'Private karaoke setup for team or friends.', 'music', 2000),
('Bowling Package', 'Bowling game package for corporate outing.', 'games', 3000),
('Indoor Team Games', 'Fun team-building games for office groups.', 'corporate', 2500);