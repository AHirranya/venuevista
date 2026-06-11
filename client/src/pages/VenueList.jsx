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
  const [foodType, setFoodType] = useState("all");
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
      venue.type?.toLowerCase().includes(searchText) ||
      venue.speciality?.toLowerCase().includes(searchText);

    const matchesType = type === "all" || venue.type === type;
    const matchesCity = city === "all" || venue.city === city;

    const matchesFoodType =
      foodType === "all" ||
      venue.food_type === foodType ||
      (foodType === "restaurant_all" && venue.type === "restaurant");

    return matchesSearch && matchesType && matchesCity && matchesFoodType;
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

  const getFoodLabel = (foodValue) => {
    if (foodValue === "veg") return "🥦 Pure Veg";
    if (foodValue === "non_veg") return "🍗 Non-Veg";
    if (foodValue === "both") return "🍽️ Veg & Non-Veg";
    return "📍 Venue";
  };

  const handleFoodFilter = (value) => {
    setFoodType(value);

    if (value === "veg" || value === "non_veg" || value === "both") {
      setType("restaurant");
    }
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
            Book restaurants, cafes, hotels, vacation stays, banquets, and
            activity places. Restaurants can be filtered by veg, non-veg, and
            mixed food options with places and reviews.
          </p>
        </div>

        <Link to="/my-bookings">
          <button type="button">My Bookings</button>
        </Link>
      </div>

      {message && <div className="message error-message">{message}</div>}

      <div className="food-filter-panel">
        <div>
          <h3>Restaurant Food Filters</h3>
          <p>Separate veg and non-veg restaurants with ratings and reviews.</p>
        </div>

        <div className="food-filter-actions">
          <button
            type="button"
            className={
              foodType === "all" ? "food-filter-btn active-food" : "food-filter-btn"
            }
            onClick={() => {
              setFoodType("all");
              setType("all");
            }}
          >
            All Venues
          </button>

          <button
            type="button"
            className={
              foodType === "veg" ? "food-filter-btn active-food veg-food" : "food-filter-btn veg-food"
            }
            onClick={() => handleFoodFilter("veg")}
          >
            🥦 Veg Restaurants
          </button>

          <button
            type="button"
            className={
              foodType === "non_veg"
                ? "food-filter-btn active-food nonveg-food"
                : "food-filter-btn nonveg-food"
            }
            onClick={() => handleFoodFilter("non_veg")}
          >
            🍗 Non-Veg Restaurants
          </button>

          <button
            type="button"
            className={
              foodType === "both"
                ? "food-filter-btn active-food both-food"
                : "food-filter-btn both-food"
            }
            onClick={() => handleFoodFilter("both")}
          >
            🍽️ Veg & Non-Veg
          </button>
        </div>
      </div>

      <div className="category-strip">
        <button
          type="button"
          className={
            type === "all" ? "category-pill active-category" : "category-pill"
          }
          onClick={() => {
            setType("all");
            setFoodType("all");
          }}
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
          placeholder="Search restaurants, veg, non-veg, places, reviews..."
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

        <select value={foodType} onChange={(e) => handleFoodFilter(e.target.value)}>
          <option value="all">All Food Types</option>
          <option value="veg">Veg Restaurants</option>
          <option value="non_veg">Non-Veg Restaurants</option>
          <option value="both">Veg & Non-Veg</option>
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

                {venue.type === "restaurant" && (
                  <div className={`food-badge ${venue.food_type || "both"}`}>
                    {getFoodLabel(venue.food_type)}
                  </div>
                )}

                <h3>{venue.name}</h3>

                <p className="venue-location">
                  📍 {venue.location}, {venue.city}
                </p>

                <p>{venue.description}</p>

                {venue.speciality && (
                  <p className="speciality-text">
                    <strong>Speciality:</strong> {venue.speciality}
                  </p>
                )}

                {venue.type === "restaurant" && (
                  <div className="review-box">
                    <div>
                      <strong>⭐ {venue.rating || "4.5"}</strong>
                      <span>{venue.review_count || 0}+ reviews</span>
                    </div>

                    <p>
                      {venue.review_summary ||
                        "Good customer experience and popular food place."}
                    </p>
                  </div>
                )}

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
              <p>Try changing search, city, category, or food type filter.</p>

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