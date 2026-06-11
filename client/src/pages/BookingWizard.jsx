import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function BookingWizard() {
  const { venueId } = useParams();
  const navigate = useNavigate();

  const [cakes, setCakes] = useState([]);
  const [themes, setThemes] = useState([]);
  const [activities, setActivities] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    venue_id: venueId,
    booking_type: "regular",
    event_type: "",
    booking_date: "",
    booking_time: "",
    guests: 2,
    cake_id: "",
    theme_id: "",
    activity_id: "",
    stealth_mode: false,
    stealth_pin: "",
    payment_method: "demo_online",
    morning_reminder: true,
    reminder_15min: true,
    confirmation_required: true,
    customer_note: ""
  });

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem(`venuevista_cart_${venueId}`) || "[]"
    );

    setCart(savedCart);

    const fetchOptions = async () => {
      try {
        const cakesRes = await API.get("/cakes");
        const themesRes = await API.get("/themes");
        const activitiesRes = await API.get("/activities");

        setCakes(cakesRes.data);
        setThemes(themesRes.data);
        setActivities(activitiesRes.data);
      } catch (error) {
        console.log("OPTIONS LOAD ERROR:", error.response?.data || error.message);
      }
    };

    fetchOptions();
  }, [venueId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const selectedCake = cakes.find(
    (cake) => String(cake.id) === String(form.cake_id)
  );

  const selectedTheme = themes.find(
    (theme) => String(theme.id) === String(form.theme_id)
  );

  const selectedActivity = activities.find(
    (activity) => String(activity.id) === String(form.activity_id)
  );

  const foodTotal = cart.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0
  );

  const cakeTotal = selectedCake ? Number(selectedCake.price) : 0;
  const themeTotal = selectedTheme ? Number(selectedTheme.price) : 0;
  const activityTotal = selectedActivity ? Number(selectedActivity.price) : 0;

  const totalAmount = foodTotal + cakeTotal + themeTotal + activityTotal;

  const generatePaymentId = () => {
    return "VV_PAY_" + Date.now();
  };

  const submitBooking = async (e) => {
    e.preventDefault();
    setMessage("");

    if (form.stealth_mode && form.stealth_pin.length < 4) {
      setMessage("Stealth PIN must be at least 4 digits.");
      return;
    }

    try {
      let paymentStatus = "pending";
      let paymentId = null;

      if (form.payment_method === "demo_online") {
        paymentStatus = "paid";
        paymentId = generatePaymentId();
      }

      if (form.payment_method === "pay_at_venue") {
        paymentStatus = "pending";
        paymentId = null;
      }

      const foodItems = cart.map((item) => ({
        menu_item_id: item.id,
        quantity: item.quantity,
        price: item.price
      }));

      const bookingData = {
        venue_id: Number(venueId),
        booking_type: form.booking_type,
        event_type: form.event_type,
        booking_date: form.booking_date,
        booking_time: form.booking_time,
        guests: Number(form.guests),
        cake_id: form.cake_id ? Number(form.cake_id) : null,
        theme_id: form.theme_id ? Number(form.theme_id) : null,
        activity_id: form.activity_id ? Number(form.activity_id) : null,
        stealth_mode: form.stealth_mode,
        stealth_pin: form.stealth_pin,
        total_amount: Number(totalAmount),
        food_items: foodItems,
        payment_status: paymentStatus,
        payment_method: form.payment_method,
        payment_id: paymentId,
        morning_reminder: form.morning_reminder,
        reminder_15min: form.reminder_15min,
        confirmation_required: form.confirmation_required,
        customer_note: form.customer_note
      };

      console.log("SENDING BOOKING DATA:", bookingData);

      await API.post("/bookings", bookingData);

      localStorage.removeItem(`venuevista_cart_${venueId}`);

      navigate("/my-bookings");
    } catch (error) {
      console.log("BOOKING ERROR:", error.response?.data || error.message);

      setMessage(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Booking failed"
      );
    }
  };

  return (
    <div className="page">
      <form className="booking-card" onSubmit={submitBooking}>
        <h2>VenueVista Booking Wizard</h2>
        <p>Choose regular, celebration, corporate, or stealth booking.</p>

        {message && <div className="message">{message}</div>}

        <label>Booking Type</label>
        <select
          name="booking_type"
          value={form.booking_type}
          onChange={handleChange}
        >
          <option value="regular">Regular Table / Room Booking</option>
          <option value="celebration">Celebration Booking</option>
          <option value="corporate">Corporate Outing</option>
          <option value="stealth">Stealth Surprise Booking</option>
        </select>

        <label>Event Type</label>
        <input
          name="event_type"
          placeholder="Birthday, anniversary, proposal, team outing..."
          value={form.event_type}
          onChange={handleChange}
        />

        <label>Date</label>
        <input
          type="date"
          name="booking_date"
          value={form.booking_date}
          onChange={handleChange}
          required
        />

        <label>Time</label>
        <input
          type="time"
          name="booking_time"
          value={form.booking_time}
          onChange={handleChange}
          required
        />

        <label>Guests</label>
        <input
          type="number"
          name="guests"
          min="1"
          value={form.guests}
          onChange={handleChange}
          required
        />

        <label>Select Cake</label>
        <select name="cake_id" value={form.cake_id} onChange={handleChange}>
          <option value="">No Cake</option>
          {cakes.map((cake) => (
            <option value={cake.id} key={cake.id}>
              {cake.name} - {cake.flavor} - ₹{cake.price}
            </option>
          ))}
        </select>

        <label>Select Decoration Theme</label>
        <select name="theme_id" value={form.theme_id} onChange={handleChange}>
          <option value="">No Theme</option>
          {themes.map((theme) => (
            <option value={theme.id} key={theme.id}>
              {theme.name} - ₹{theme.price}
            </option>
          ))}
        </select>

        <label>Select Activity</label>
        <select
          name="activity_id"
          value={form.activity_id}
          onChange={handleChange}
        >
          <option value="">No Activity</option>
          {activities.map((activity) => (
            <option value={activity.id} key={activity.id}>
              {activity.name} - ₹{activity.price}
            </option>
          ))}
        </select>

        <label className="checkbox-row">
          <input
            type="checkbox"
            name="stealth_mode"
            checked={form.stealth_mode}
            onChange={handleChange}
          />
          Enable Stealth Mode
        </label>

        {form.stealth_mode && (
          <input
            type="password"
            name="stealth_pin"
            placeholder="Create secret PIN minimum 4 digits"
            value={form.stealth_pin}
            onChange={handleChange}
          />
        )}

        <div className="booking-summary">
          <h3>Reminder & Confirmation Options</h3>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="morning_reminder"
              checked={form.morning_reminder}
              onChange={handleChange}
            />
            Send morning reminder
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="reminder_15min"
              checked={form.reminder_15min}
              onChange={handleChange}
            />
            Send 15-minute reminder
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="confirmation_required"
              checked={form.confirmation_required}
              onChange={handleChange}
            />
            Ask confirmation before arrival
          </label>

          <label>Customer Note</label>
          <textarea
            name="customer_note"
            placeholder="Example: Need appetizers ready when we reach, window side table preferred..."
            value={form.customer_note}
            onChange={handleChange}
          />
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>

          <p>Food Total: ₹{foodTotal}</p>
          <p>Cake Total: ₹{cakeTotal}</p>
          <p>Theme Total: ₹{themeTotal}</p>
          <p>Activity Total: ₹{activityTotal}</p>

          <h2>Total Amount: ₹{totalAmount}</h2>

          <h4>Pre-ordered Food</h4>

          {cart.length === 0 && <p>No food items selected.</p>}

          {cart.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity} = ₹
              {Number(item.price) * Number(item.quantity)}
            </p>
          ))}
        </div>

        <div className="payment-box">
          <h3>Payment</h3>

          <label>Payment Method</label>
          <select
            name="payment_method"
            value={form.payment_method}
            onChange={handleChange}
          >
            <option value="demo_online">Demo Online Payment</option>
            <option value="pay_at_venue">Pay at Venue</option>
          </select>

          {form.payment_method === "demo_online" && (
            <div className="payment-note success-note">
              Demo payment will be marked as paid automatically.
            </div>
          )}

          {form.payment_method === "pay_at_venue" && (
            <div className="payment-note warning-note">
              Payment will remain pending until admin confirms it.
            </div>
          )}
        </div>

        <button type="submit">
          {form.payment_method === "demo_online"
            ? "Pay & Confirm Booking"
            : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}

export default BookingWizard;