import { useEffect, useState } from "react";
import API from "../api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/my");
      setBookings(res.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (id) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await API.put(`/bookings/${id}/cancel`);
      setMessage("Booking cancelled successfully");
      fetchBookings();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to cancel booking");
    }
  };

  const yesNo = (value) => {
    return value ? "Yes" : "No";
  };

  return (
    <div className="page">
      <div className="topbar">
        <div>
          <h2>My Bookings</h2>
          <p>View your bookings, payment status, and reminder preferences.</p>
        </div>
      </div>

      {message && <div className="message">{message}</div>}

      <div className="booking-list">
        {bookings.map((booking) => (
          <div className="booking-item" key={booking.id}>
            <h3>
              {booking.stealth_mode
                ? booking.stealth_title || "Private Booking"
                : booking.venue_name}
            </h3>

            <p>Location: {booking.venue_location}, {booking.venue_city}</p>
            <p>Booking Type: {booking.booking_type}</p>
            <p>
              Event:{" "}
              {booking.stealth_mode
                ? "Hidden"
                : booking.event_type || "N/A"}
            </p>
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
              <h3>Reminder Details</h3>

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

            {booking.status === "pending" && (
              <button
                className="danger-btn"
                onClick={() => cancelBooking(booking.id)}
              >
                Cancel Booking
              </button>
            )}
          </div>
        ))}

        {bookings.length === 0 && <p>No bookings found.</p>}
      </div>
    </div>
  );
}

export default MyBookings;    