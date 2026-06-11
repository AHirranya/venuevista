import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import BrandLogo from "../components/BrandLogo";
import ThemeToggle from "../components/ThemeToggle";

function VenueList() {
  const [venues, setVenues] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [city, setCity] = useState("all");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchVenues = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await API.get("/venues");

      if (Array.isArray(res.data)) {
        setVenues(res.data);
      } else {
        setVenues([]);
        setMessage("Invalid venues data received from backend");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Failed to load venues"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVenues();
  }, []);

  const cities = useMemo(() => {
    const uniqueCities = [...new Set(venues.map((venue) => venue.city))];
    return uniqueCities.filter(Boolean);
  }, [venues]);

  const filteredVenues = venues.filter((venue) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      venue.name?.toLowerCase().includes(searchText) ||
      venue.location?.toLowerCase().includes(searchText) ||
      venue.city?.toLowerCase().includes(searchText) ||
      venue.description?.toLowerCase().includes(searchText) ||
      venue.type?.toLowerCase().includes(searchText);

    const matchesType = type === "all" || venue.type === type;
    const matchesCity = city === "all" || venue.city === city;

    return matchesSearch && matchesType && matchesCity;
  });

  const getTypeLabel = (venueType) => {
    if (venueType === "restaurant") return "Restaurant";
    if (venueType === "hotel") return "Hotel Room";
    if (venueType === "cafe") return "Cafe";
    if (venueType === "vacation_stay") return "Vacation Stay";
    if (venueType === "banquet") return "Banquet";
    if (venueType === "activity_place") return "Activity Place";
    return venueType || "Venue";
  };

  const getButtonLabel = (venueType) => {
    if (venueType === "hotel") return "Book Room";
    if (venueType === "vacation_stay") return "Book Stay";
    if (venueType === "cafe") return "Reserve Cafe";
    if (venueType === "restaurant") return "Book Table";
    return "Book Now";
  };

  return (
    <div className="page">
      <div className="premium-app-navbar">
        <BrandLogo />

        <div className="customer-nav-actions">
          <ThemeToggle />

          <Link to="/home">Home</Link>

          <Link to="/my-bookings">My Bookings</Link>
        </div>
      </div>

      <div className="topbar premium-topbar">
        <div>
          <span className="hero-badge">Explore Venues</span>
          <h2>Hyderabad venues for every occasion</h2>
          <p>
            Book restaurants, cafes, hotel rooms, vacation stays, banquets, and
            activity places in one professional platform.
          </p>
        </div>

        <Link to="/my-bookings">
          <button type="button">My Bookings</button>
        </Link>
      </div>

      {message && <div className="message error-message">{message}</div>}

      <div className="category-strip">
        <button
          type="button"
          className={
            type === "all" ? "category-pill active-category" : "category-pill"
          }
          onClick={() => setType("all")}
        >
          All
        </button>

        <button
          type="button"
          className={
            type === "restaurant"
              ? "category-pill active-category"
              : "category-pill"
          }
          onClick={() => setType("restaurant")}
        >
          Restaurants
        </button>

        <button
          type="button"
          className={
            type === "cafe" ? "category-pill active-category" : "category-pill"
          }
          onClick={() => setType("cafe")}
        >
          Cafes
        </button>

        <button
          type="button"
          className={
            type === "hotel" ? "category-pill active-category" : "category-pill"
          }
          onClick={() => setType("hotel")}
        >
          Hotel Rooms
        </button>

        <button
          type="button"
          className={
            type === "vacation_stay"
              ? "category-pill active-category"
              : "category-pill"
          }
          onClick={() => setType("vacation_stay")}
        >
          Vacation Stays
        </button>

        <button
          type="button"
          className={
            type === "banquet"
              ? "category-pill active-category"
              : "category-pill"
          }
          onClick={() => setType("banquet")}
        >
          Banquets
        </button>

        <button
          type="button"
          className={
            type === "activity_place"
              ? "category-pill active-category"
              : "category-pill"
          }
          onClick={() => setType("activity_place")}
        >
          Activities
        </button>
      </div>

      <div className="search-section">
        <input
          placeholder="Search hotels, cafes, restaurants, banquets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="restaurant">Restaurants</option>
          <option value="cafe">Cafes</option>
          <option value="hotel">Hotel Rooms</option>
          <option value="vacation_stay">Vacation Stays</option>
          <option value="banquet">Banquets</option>
          <option value="activity_place">Activity Places</option>
        </select>

        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="all">All Cities</option>

          {cities.map((cityName) => (
            <option key={cityName} value={cityName}>
              {cityName}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="empty-state">
          <h3>Loading venues...</h3>
          <p>Please wait while we fetch venues from backend.</p>
        </div>
      )}

      {!loading && (
        <div className="venue-grid">
          {filteredVenues.map((venue) => (
            <div className="venue-card premium-venue-card" key={venue.id}>
              <img
                src={
                  venue.image_url ||
                  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80"
                }
                alt={venue.name}
              />

              <div className="venue-card-body">
                <div className="venue-type-row">
                  <span className={`venue-type-badge ${venue.type}`}>
                    {getTypeLabel(venue.type)}
                  </span>

                  <span className="venue-rating">⭐ {venue.rating || "4.5"}</span>
                </div>

                <h3>{venue.name}</h3>

                <p className="venue-location">
                  {venue.location}, {venue.city}
                </p>

                <p>{venue.description}</p>

                <div className="venue-meta-row">
                  <span>👥 Capacity: {venue.capacity || "N/A"}</span>
                  <span>💰 {venue.price_range || "₹₹"}</span>
                </div>

                <div className="card-actions">
                  <Link to={`/venues/${venue.id}`}>
                    <button type="button">View Details</button>
                  </Link>

                  <Link to={`/booking/${venue.id}`}>
                    <button type="button">{getButtonLabel(venue.type)}</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {filteredVenues.length === 0 && (
            <div className="empty-state">
              <h3>No venues found</h3>
              <p>Try changing your search, city, or category filter.</p>
              <button type="button" onClick={fetchVenues}>
                Reload Venues
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default VenueList;