import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import ReportCharts from "../components/ReportCharts";

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [venues, setVenues] = useState([]);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState(null);
  const [cakes, setCakes] = useState([]);
  const [themes, setThemes] = useState([]);
  const [activities, setActivities] = useState([]);
  const [menuItems, setMenuItems] = useState([]);

  const [editingMenuId, setEditingMenuId] = useState(null);
  const [editingCakeId, setEditingCakeId] = useState(null);
  const [editingThemeId, setEditingThemeId] = useState(null);
  const [editingActivityId, setEditingActivityId] = useState(null);

  const [message, setMessage] = useState("");

  const [venueForm, setVenueForm] = useState({
    name: "",
    location: "",
    city: "",
    description: "",
    image_url: "",
    type: "restaurant",
    capacity: "",
    price_range: "₹₹",
    rating: 4.5
  });

  const [menuForm, setMenuForm] = useState({
    venue_id: "",
    name: "",
    description: "",
    price: "",
    category: "",
    image_url: "",
    is_available: true
  });

  const [cakeForm, setCakeForm] = useState({
    name: "",
    flavor: "",
    weight: "",
    price: "",
    image_url: ""
  });

  const [themeForm, setThemeForm] = useState({
    name: "",
    event_type: "birthday",
    description: "",
    price: "",
    image_url: ""
  });

  const [activityForm, setActivityForm] = useState({
    name: "",
    description: "",
    category: "",
    price: ""
  });

  const logout = () => {
    localStorage.removeItem("venuevista_token");
    localStorage.removeItem("venuevista_user");
    navigate("/login");
  };

  const yesNo = (value) => {
    return value ? "Yes" : "No";
  };

  const fetchDashboardData = async () => {
    try {
      const statsRes = await API.get("/admin/stats");
      const bookingsRes = await API.get("/bookings/admin/all");
      const venuesRes = await API.get("/venues");
      const usersRes = await API.get("/admin/users");
      const reportsRes = await API.get("/admin/reports");
      const cakesRes = await API.get("/cakes");
      const themesRes = await API.get("/themes");
      const activitiesRes = await API.get("/activities");
      const menuRes = await API.get("/menu");

      setStats(statsRes.data);
      setBookings(bookingsRes.data);
      setVenues(venuesRes.data);
      setUsers(usersRes.data);
      setReports(reportsRes.data);
      setCakes(cakesRes.data);
      setThemes(themesRes.data);
      setActivities(activitiesRes.data);
      setMenuItems(menuRes.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load admin data");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleVenueChange = (e) => {
    setVenueForm({ ...venueForm, [e.target.name]: e.target.value });
  };

  const handleMenuChange = (e) => {
    const { name, value, type, checked } = e.target;

    setMenuForm({
      ...menuForm,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleCakeChange = (e) => {
    setCakeForm({ ...cakeForm, [e.target.name]: e.target.value });
  };

  const handleThemeChange = (e) => {
    setThemeForm({ ...themeForm, [e.target.name]: e.target.value });
  };

  const handleActivityChange = (e) => {
    setActivityForm({ ...activityForm, [e.target.name]: e.target.value });
  };

  const addVenue = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await API.post("/venues", venueForm);

      setMessage("Venue added successfully");

      setVenueForm({
        name: "",
        location: "",
        city: "",
        description: "",
        image_url: "",
        type: "restaurant",
        capacity: "",
        price_range: "₹₹",
        rating: 4.5
      });

      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to add venue");
    }
  };

  const deleteVenue = async (id) => {
    if (!window.confirm("Delete this venue?")) return;

    try {
      await API.delete(`/venues/${id}`);
      setMessage("Venue deleted successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete venue");
    }
  };

  const addOrUpdateMenuItem = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const payload = {
        ...menuForm,
        venue_id: Number(menuForm.venue_id),
        price: Number(menuForm.price)
      };

      if (editingMenuId) {
        await API.put(`/menu/${editingMenuId}`, payload);
        setMessage("Menu item updated successfully");
      } else {
        await API.post("/menu", payload);
        setMessage("Menu item added successfully");
      }

      setMenuForm({
        venue_id: "",
        name: "",
        description: "",
        price: "",
        category: "",
        image_url: "",
        is_available: true
      });

      setEditingMenuId(null);
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save menu item");
    }
  };

  const editMenuItem = (item) => {
    setEditingMenuId(item.id);

    setMenuForm({
      venue_id: item.venue_id || "",
      name: item.name || "",
      description: item.description || "",
      price: item.price || "",
      category: item.category || "",
      image_url: item.image_url || "",
      is_available: item.is_available
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelMenuEdit = () => {
    setEditingMenuId(null);

    setMenuForm({
      venue_id: "",
      name: "",
      description: "",
      price: "",
      category: "",
      image_url: "",
      is_available: true
    });
  };

  const deleteMenuItem = async (id) => {
    if (!window.confirm("Delete this menu item?")) return;

    try {
      await API.delete(`/menu/${id}`);
      setMessage("Menu item deleted successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete menu item");
    }
  };

  const toggleMenuAvailability = async (item) => {
    try {
      await API.put(`/menu/${item.id}`, {
        venue_id: item.venue_id,
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category,
        image_url: item.image_url,
        is_available: !item.is_available
      });

      setMessage("Menu availability updated");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update availability");
    }
  };

  const addOrUpdateCake = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const payload = {
        ...cakeForm,
        price: Number(cakeForm.price)
      };

      if (editingCakeId) {
        await API.put(`/cakes/${editingCakeId}`, payload);
        setMessage("Cake updated successfully");
      } else {
        await API.post("/cakes", payload);
        setMessage("Cake added successfully");
      }

      setCakeForm({
        name: "",
        flavor: "",
        weight: "",
        price: "",
        image_url: ""
      });

      setEditingCakeId(null);
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save cake");
    }
  };

  const editCake = (cake) => {
    setEditingCakeId(cake.id);

    setCakeForm({
      name: cake.name || "",
      flavor: cake.flavor || "",
      weight: cake.weight || "",
      price: cake.price || "",
      image_url: cake.image_url || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelCakeEdit = () => {
    setEditingCakeId(null);

    setCakeForm({
      name: "",
      flavor: "",
      weight: "",
      price: "",
      image_url: ""
    });
  };

  const deleteCake = async (id) => {
    if (!window.confirm("Delete this cake?")) return;

    try {
      await API.delete(`/cakes/${id}`);
      setMessage("Cake deleted successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete cake");
    }
  };

  const addOrUpdateTheme = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const payload = {
        ...themeForm,
        price: Number(themeForm.price)
      };

      if (editingThemeId) {
        await API.put(`/themes/${editingThemeId}`, payload);
        setMessage("Theme updated successfully");
      } else {
        await API.post("/themes", payload);
        setMessage("Theme added successfully");
      }

      setThemeForm({
        name: "",
        event_type: "birthday",
        description: "",
        price: "",
        image_url: ""
      });

      setEditingThemeId(null);
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save theme");
    }
  };

  const editTheme = (theme) => {
    setEditingThemeId(theme.id);

    setThemeForm({
      name: theme.name || "",
      event_type: theme.event_type || "birthday",
      description: theme.description || "",
      price: theme.price || "",
      image_url: theme.image_url || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelThemeEdit = () => {
    setEditingThemeId(null);

    setThemeForm({
      name: "",
      event_type: "birthday",
      description: "",
      price: "",
      image_url: ""
    });
  };

  const deleteTheme = async (id) => {
    if (!window.confirm("Delete this theme?")) return;

    try {
      await API.delete(`/themes/${id}`);
      setMessage("Theme deleted successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete theme");
    }
  };

  const addOrUpdateActivity = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const payload = {
        ...activityForm,
        price: Number(activityForm.price)
      };

      if (editingActivityId) {
        await API.put(`/activities/${editingActivityId}`, payload);
        setMessage("Activity updated successfully");
      } else {
        await API.post("/activities", payload);
        setMessage("Activity added successfully");
      }

      setActivityForm({
        name: "",
        description: "",
        category: "",
        price: ""
      });

      setEditingActivityId(null);
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save activity");
    }
  };

  const editActivity = (activity) => {
    setEditingActivityId(activity.id);

    setActivityForm({
      name: activity.name || "",
      description: activity.description || "",
      category: activity.category || "",
      price: activity.price || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelActivityEdit = () => {
    setEditingActivityId(null);

    setActivityForm({
      name: "",
      description: "",
      category: "",
      price: ""
    });
  };

  const deleteActivity = async (id) => {
    if (!window.confirm("Delete this activity?")) return;

    try {
      await API.delete(`/activities/${id}`);
      setMessage("Activity deleted successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete activity");
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}/status`, { status });
      setMessage(`Booking ${status} successfully`);
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update booking");
    }
  };

  const updatePaymentStatus = async (id, payment_status) => {
    try {
      await API.put(`/bookings/${id}/payment`, { payment_status });
      setMessage(`Payment marked as ${payment_status}`);
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update payment");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await API.delete(`/admin/users/${id}`);
      setMessage("User deleted successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete user");
    }
  };

  const changeUserRole = async (id, role) => {
    try {
      await API.put(`/admin/users/${id}/role`, { role });
      setMessage("User role updated successfully");
      fetchDashboardData();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update user role");
    }
  };

  const sidebarButtons = [
    ["overview", "Dashboard"],
    ["venues", "Manage Venues"],
    ["menu", "Manage Menu"],
    ["cakes", "Manage Cakes"],
    ["themes", "Manage Themes"],
    ["activities", "Manage Activities"],
    ["bookings", "Manage Bookings"],
    ["users", "Manage Users"],
    ["reports", "Reports"]
  ];

  return (
    <div className="admin-page">
      <aside className="admin-sidebar">
        <h2>VenueVista</h2>
        <p>Admin Panel</p>

        {sidebarButtons.map(([key, label]) => (
          <button
            key={key}
            className={activeTab === key ? "active-tab" : ""}
            onClick={() => setActiveTab(key)}
          >
            {label}
          </button>
        ))}

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="admin-content">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>
            Manage venues, menus, cakes, themes, activities, bookings, users,
            payments, reminders, and reports.
          </p>
        </div>

        {message && <div className="message">{message}</div>}

        {activeTab === "overview" && (
          <>
            <div className="admin-stats-grid">
              <div className="admin-stat-card">
                <h3>Total Users</h3>
                <p>{stats?.total_users || 0}</p>
              </div>

              <div className="admin-stat-card">
                <h3>Total Admins</h3>
                <p>{stats?.total_admins || 0}</p>
              </div>

              <div className="admin-stat-card">
                <h3>Total Venues</h3>
                <p>{stats?.total_venues || 0}</p>
              </div>

              <div className="admin-stat-card">
                <h3>Total Bookings</h3>
                <p>{stats?.total_bookings || 0}</p>
              </div>

              <div className="admin-stat-card">
                <h3>Total Revenue</h3>
                <p>₹{stats?.total_revenue || 0}</p>
              </div>
            </div>

            <div className="admin-section">
              <h2>Recent Bookings</h2>

              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Venue</th>
                      <th>Type</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Payment</th>
                    </tr>
                  </thead>

                  <tbody>
                    {bookings.slice(0, 5).map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.customer_name}</td>
                        <td>{booking.venue_name}</td>
                        <td>{booking.booking_type}</td>
                        <td>{booking.booking_date}</td>
                        <td>
                          <span className={`status-badge ${booking.status}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`payment-badge ${
                              booking.payment_status || "pending"
                            }`}
                          >
                            {booking.payment_status || "pending"}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {bookings.length === 0 && (
                      <tr>
                        <td colSpan="6">No bookings found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "venues" && (
          <div className="admin-section">
            <h2>Add Venue</h2>

            <form className="admin-form" onSubmit={addVenue}>
              <input
                name="name"
                placeholder="Venue name"
                value={venueForm.name}
                onChange={handleVenueChange}
                required
              />

              <input
                name="location"
                placeholder="Location"
                value={venueForm.location}
                onChange={handleVenueChange}
                required
              />

              <input
                name="city"
                placeholder="City"
                value={venueForm.city}
                onChange={handleVenueChange}
                required
              />

              <select
                name="type"
                value={venueForm.type}
                onChange={handleVenueChange}
              >
                <option value="restaurant">Restaurant</option>
                <option value="hotel">Hotel</option>
                <option value="banquet">Banquet</option>
                <option value="activity_place">Activity Place</option>
              </select>

              <input
                name="capacity"
                type="number"
                placeholder="Capacity"
                value={venueForm.capacity}
                onChange={handleVenueChange}
              />

              <input
                name="price_range"
                placeholder="Price range"
                value={venueForm.price_range}
                onChange={handleVenueChange}
              />

              <input
                name="rating"
                type="number"
                step="0.1"
                placeholder="Rating"
                value={venueForm.rating}
                onChange={handleVenueChange}
              />

              <input
                name="image_url"
                placeholder="Image URL"
                value={venueForm.image_url}
                onChange={handleVenueChange}
              />

              <textarea
                name="description"
                placeholder="Venue description"
                value={venueForm.description}
                onChange={handleVenueChange}
              />

              <button type="submit">Add Venue</button>
            </form>

            <h2>All Venues</h2>

            <div className="admin-card-grid">
              {venues.map((venue) => (
                <div className="admin-venue-card" key={venue.id}>
                  <img
                    src={
                      venue.image_url ||
                      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                    }
                    alt={venue.name}
                  />

                  <div>
                    <h3>{venue.name}</h3>
                    <p>
                      {venue.location}, {venue.city}
                    </p>
                    <p>{venue.type}</p>
                    <p>Capacity: {venue.capacity}</p>
                    <p>Rating: {venue.rating}</p>

                    <button onClick={() => deleteVenue(venue.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {venues.length === 0 && <p>No venues found.</p>}
            </div>
          </div>
        )}

        {activeTab === "menu" && (
          <div className="admin-section">
            <h2>{editingMenuId ? "Edit Menu Item" : "Add Menu Item"}</h2>

            <form className="admin-form" onSubmit={addOrUpdateMenuItem}>
              <select
                name="venue_id"
                value={menuForm.venue_id}
                onChange={handleMenuChange}
                required
              >
                <option value="">Select Venue</option>

                {venues.map((venue) => (
                  <option key={venue.id} value={venue.id}>
                    {venue.name}
                  </option>
                ))}
              </select>

              <input
                name="name"
                placeholder="Food item name"
                value={menuForm.name}
                onChange={handleMenuChange}
                required
              />

              <input
                name="category"
                placeholder="Category"
                value={menuForm.category}
                onChange={handleMenuChange}
              />

              <input
                name="price"
                type="number"
                placeholder="Price"
                value={menuForm.price}
                onChange={handleMenuChange}
                required
              />

              <input
                name="image_url"
                placeholder="Image URL"
                value={menuForm.image_url}
                onChange={handleMenuChange}
              />

              <textarea
                name="description"
                placeholder="Description"
                value={menuForm.description}
                onChange={handleMenuChange}
              />

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={menuForm.is_available}
                  onChange={handleMenuChange}
                />
                Available
              </label>

              <button type="submit">
                {editingMenuId ? "Update Menu Item" : "Add Menu Item"}
              </button>

              {editingMenuId && (
                <button
                  type="button"
                  className="danger-btn"
                  onClick={cancelMenuEdit}
                >
                  Cancel Edit
                </button>
              )}
            </form>

            <h2>All Menu Items</h2>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Venue</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Available</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {menuItems.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.venue_name || "N/A"}</td>
                      <td>{item.category || "N/A"}</td>
                      <td>₹{item.price}</td>
                      <td>
                        <span
                          className={`payment-badge ${
                            item.is_available ? "paid" : "failed"
                          }`}
                        >
                          {item.is_available ? "Available" : "Unavailable"}
                        </span>
                      </td>
                      <td>
                        <div className="action-row">
                          <button onClick={() => editMenuItem(item)}>
                            Edit
                          </button>

                          <button onClick={() => toggleMenuAvailability(item)}>
                            {item.is_available ? "Disable" : "Enable"}
                          </button>

                          <button
                            className="danger-btn"
                            onClick={() => deleteMenuItem(item.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {menuItems.length === 0 && (
                    <tr>
                      <td colSpan="6">No menu items found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "cakes" && (
          <div className="admin-section">
            <h2>{editingCakeId ? "Edit Cake" : "Add Cake"}</h2>

            <form className="admin-form" onSubmit={addOrUpdateCake}>
              <input
                name="name"
                placeholder="Cake name"
                value={cakeForm.name}
                onChange={handleCakeChange}
                required
              />

              <input
                name="flavor"
                placeholder="Flavor"
                value={cakeForm.flavor}
                onChange={handleCakeChange}
              />

              <input
                name="weight"
                placeholder="Weight e.g. 1 KG"
                value={cakeForm.weight}
                onChange={handleCakeChange}
              />

              <input
                name="price"
                type="number"
                placeholder="Price"
                value={cakeForm.price}
                onChange={handleCakeChange}
                required
              />

              <input
                name="image_url"
                placeholder="Image URL"
                value={cakeForm.image_url}
                onChange={handleCakeChange}
              />

              <button type="submit">
                {editingCakeId ? "Update Cake" : "Add Cake"}
              </button>

              {editingCakeId && (
                <button
                  type="button"
                  className="danger-btn"
                  onClick={cancelCakeEdit}
                >
                  Cancel Edit
                </button>
              )}
            </form>

            <h2>All Cakes</h2>

            <div className="admin-card-grid">
              {cakes.map((cake) => (
                <div className="admin-venue-card" key={cake.id}>
                  <div>
                    <h3>{cake.name}</h3>
                    <p>Flavor: {cake.flavor || "N/A"}</p>
                    <p>Weight: {cake.weight || "N/A"}</p>
                    <p>Price: ₹{cake.price}</p>

                    <div className="action-row">
                      <button onClick={() => editCake(cake)}>Edit</button>

                      <button
                        className="danger-btn"
                        onClick={() => deleteCake(cake.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {cakes.length === 0 && <p>No cakes found.</p>}
            </div>
          </div>
        )}

        {activeTab === "themes" && (
          <div className="admin-section">
            <h2>
              {editingThemeId
                ? "Edit Decoration Theme"
                : "Add Decoration Theme"}
            </h2>

            <form className="admin-form" onSubmit={addOrUpdateTheme}>
              <input
                name="name"
                placeholder="Theme name"
                value={themeForm.name}
                onChange={handleThemeChange}
                required
              />

              <select
                name="event_type"
                value={themeForm.event_type}
                onChange={handleThemeChange}
              >
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="proposal">Proposal</option>
                <option value="corporate">Corporate</option>
              </select>

              <input
                name="price"
                type="number"
                placeholder="Price"
                value={themeForm.price}
                onChange={handleThemeChange}
                required
              />

              <input
                name="image_url"
                placeholder="Image URL"
                value={themeForm.image_url}
                onChange={handleThemeChange}
              />

              <textarea
                name="description"
                placeholder="Theme description"
                value={themeForm.description}
                onChange={handleThemeChange}
              />

              <button type="submit">
                {editingThemeId ? "Update Theme" : "Add Theme"}
              </button>

              {editingThemeId && (
                <button
                  type="button"
                  className="danger-btn"
                  onClick={cancelThemeEdit}
                >
                  Cancel Edit
                </button>
              )}
            </form>

            <h2>All Themes</h2>

            <div className="admin-card-grid">
              {themes.map((theme) => (
                <div className="admin-venue-card" key={theme.id}>
                  <div>
                    <h3>{theme.name}</h3>
                    <p>Event Type: {theme.event_type}</p>
                    <p>{theme.description}</p>
                    <p>Price: ₹{theme.price}</p>

                    <div className="action-row">
                      <button onClick={() => editTheme(theme)}>Edit</button>

                      <button
                        className="danger-btn"
                        onClick={() => deleteTheme(theme.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {themes.length === 0 && <p>No themes found.</p>}
            </div>
          </div>
        )}

        {activeTab === "activities" && (
          <div className="admin-section">
            <h2>{editingActivityId ? "Edit Activity" : "Add Activity"}</h2>

            <form className="admin-form" onSubmit={addOrUpdateActivity}>
              <input
                name="name"
                placeholder="Activity name"
                value={activityForm.name}
                onChange={handleActivityChange}
                required
              />

              <input
                name="category"
                placeholder="Category e.g. games, music, corporate"
                value={activityForm.category}
                onChange={handleActivityChange}
              />

              <input
                name="price"
                type="number"
                placeholder="Price"
                value={activityForm.price}
                onChange={handleActivityChange}
                required
              />

              <textarea
                name="description"
                placeholder="Activity description"
                value={activityForm.description}
                onChange={handleActivityChange}
              />

              <button type="submit">
                {editingActivityId ? "Update Activity" : "Add Activity"}
              </button>

              {editingActivityId && (
                <button
                  type="button"
                  className="danger-btn"
                  onClick={cancelActivityEdit}
                >
                  Cancel Edit
                </button>
              )}
            </form>

            <h2>All Activities</h2>

            <div className="admin-card-grid">
              {activities.map((activity) => (
                <div className="admin-venue-card" key={activity.id}>
                  <div>
                    <h3>{activity.name}</h3>
                    <p>Category: {activity.category || "N/A"}</p>
                    <p>{activity.description}</p>
                    <p>Price: ₹{activity.price}</p>

                    <div className="action-row">
                      <button onClick={() => editActivity(activity)}>
                        Edit
                      </button>

                      <button
                        className="danger-btn"
                        onClick={() => deleteActivity(activity.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {activities.length === 0 && <p>No activities found.</p>}
            </div>
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="admin-section">
            <h2>All Bookings</h2>

            <div className="booking-list">
              {bookings.map((booking) => (
                <div className="booking-item" key={booking.id}>
                  <h3>{booking.venue_name}</h3>

                  <p>Customer: {booking.customer_name}</p>
                  <p>Email: {booking.customer_email}</p>
                  <p>Type: {booking.booking_type}</p>
                  <p>Event: {booking.event_type || "N/A"}</p>
                  <p>Date: {booking.booking_date}</p>
                  <p>Time: {booking.booking_time}</p>
                  <p>Guests: {booking.guests}</p>
                  <p>Total Amount: ₹{booking.total_amount || 0}</p>

                  <p>
                    Booking Status:{" "}
                    <span className={`status-badge ${booking.status}`}>
                      {booking.status}
                    </span>
                  </p>

                  <p>
                    Payment Status:{" "}
                    <span
                      className={`payment-badge ${
                        booking.payment_status || "pending"
                      }`}
                    >
                      {booking.payment_status || "pending"}
                    </span>
                  </p>

                  <p>Payment Method: {booking.payment_method || "N/A"}</p>

                  {booking.payment_id && <p>Payment ID: {booking.payment_id}</p>}

                  <div className="booking-summary">
                    <h3>Reminder & Confirmation Details</h3>
                    <p>Morning Reminder: {yesNo(booking.morning_reminder)}</p>
                    <p>15-Minute Reminder: {yesNo(booking.reminder_15min)}</p>
                    <p>
                      Confirmation Required:{" "}
                      {yesNo(booking.confirmation_required)}
                    </p>

                    {booking.customer_note ? (
                      <p>Customer Note: {booking.customer_note}</p>
                    ) : (
                      <p>Customer Note: No note added</p>
                    )}
                  </div>

                  <label>Change Payment Status</label>

                  <select
                    value={booking.payment_status || "pending"}
                    onChange={(e) =>
                      updatePaymentStatus(booking.id, e.target.value)
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                  </select>

                  <div className="action-row">
                    <button
                      onClick={() =>
                        updateBookingStatus(booking.id, "accepted")
                      }
                    >
                      Accept
                    </button>

                    <button
                      onClick={() =>
                        updateBookingStatus(booking.id, "rejected")
                      }
                    >
                      Reject
                    </button>

                    <button
                      onClick={() =>
                        updateBookingStatus(booking.id, "completed")
                      }
                    >
                      Complete
                    </button>

                    <button
                      onClick={() =>
                        updateBookingStatus(booking.id, "cancelled")
                      }
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}

              {bookings.length === 0 && <p>No bookings found.</p>}
            </div>
          </div>
        )}

        {activeTab === "users" && (
          <div className="admin-section">
            <h2>Manage Users</h2>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Current Role</th>
                    <th>Change Role</th>
                    <th>Created At</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role}
                        </span>
                      </td>

                      <td>
                        <select
                          value={user.role}
                          onChange={(e) =>
                            changeUserRole(user.id, e.target.value)
                          }
                        >
                          <option value="customer">Customer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td>{new Date(user.created_at).toLocaleString()}</td>

                      <td>
                        <button onClick={() => deleteUser(user.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {users.length === 0 && (
                    <tr>
                      <td colSpan="6">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "reports" && (
          <div className="admin-section">
            <h2>Reports</h2>

            <ReportCharts reports={reports} />

            <div className="report-grid">
              <div className="report-card">
                <h3>Bookings by Type</h3>

                {reports?.booking_types?.map((item) => (
                  <p key={item.booking_type}>
                    {item.booking_type}: <strong>{item.count}</strong>
                  </p>
                ))}
              </div>

              <div className="report-card">
                <h3>Bookings by Status</h3>

                {reports?.booking_status?.map((item) => (
                  <p key={item.status}>
                    {item.status}: <strong>{item.count}</strong>
                  </p>
                ))}
              </div>

              <div className="report-card">
                <h3>Popular Venues</h3>

                {reports?.popular_venues?.map((venue) => (
                  <p key={venue.id}>
                    {venue.name}: <strong>{venue.total_bookings}</strong>
                  </p>
                ))}
              </div>

              <div className="report-card">
                <h3>Revenue by Venue</h3>

                {reports?.revenue_by_venue?.map((venue) => (
                  <p key={venue.name}>
                    {venue.name}: <strong>₹{venue.revenue}</strong>
                  </p>
                ))}
              </div>
            </div>

            <h2>Recent Report Data</h2>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Venue</th>
                    <th>Type</th>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {reports?.recent_bookings?.map((booking) => (
                    <tr key={booking.id}>
                      <td>{booking.customer_name}</td>
                      <td>{booking.venue_name}</td>
                      <td>{booking.booking_type}</td>
                      <td>{booking.event_type || "N/A"}</td>
                      <td>{booking.booking_date}</td>
                      <td>
                        <span className={`status-badge ${booking.status}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`payment-badge ${
                            booking.payment_status || "pending"
                          }`}
                        >
                          {booking.payment_status || "pending"}
                        </span>
                      </td>
                      <td>₹{booking.total_amount}</td>
                    </tr>
                  ))}

                  {(!reports?.recent_bookings ||
                    reports.recent_bookings.length === 0) && (
                    <tr>
                      <td colSpan="8">No report data found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;