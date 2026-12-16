import { useEffect, useState } from "react";
import apiRequest from "../services/api";
import "./BookingSection.css";

function BookingSection({ role }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const endpoint =
    role === "OWNER" ? "/api/owner/bookings" : "/api/users/bookings";

  async function loadBookings() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest(endpoint);
      setBookings(data);
    } catch (err) {
      setError(err.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBookings();
  }, [endpoint]);

  async function updateStatus(bookingId, status) {
    setUpdatingId(bookingId);
    setError("");
    setMessage("");

    try {
      await apiRequest(
        `/api/owner/bookings/${bookingId}?status=${status}`,
        { method: "PUT" }
      );

      setMessage(`Booking ${status.toLowerCase()} successfully.`);
      await loadBookings();
    } catch (err) {
      setError(err.message || "Unable to update booking status.");
    } finally {
      setUpdatingId(null);
    }
  }

  function formatDate(dateValue) {
    if (!dateValue) return "Not available";

    return new Date(dateValue).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <section className="booking-section">
      <div className="booking-section-header">
        <h2>{role === "OWNER" ? "PG Booking Requests" : "My Bookings"}</h2>
        <button type="button" onClick={loadBookings} disabled={loading}>
          Refresh
        </button>
      </div>

      {message && <p className="booking-success">{message}</p>}
      {error && <p className="booking-error">{error}</p>}

      {loading ? (
        <p>Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="no-bookings">No bookings available yet.</p>
      ) : (
        <div className="booking-table-wrapper">
          <table className="booking-table">
            <thead>
              <tr>
                <th>PG Name</th>
                {role === "OWNER" && (
                  <>
                    <th>User Name</th>
                    <th>User Email</th>
                  </>
                )}
                <th>Booking Date</th>
                <th>Status</th>
                {role === "OWNER" && <th>Actions</th>}
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.pgName}</td>

                  {role === "OWNER" && (
                    <>
                      <td>{booking.userName}</td>
                      <td>{booking.userEmail}</td>
                    </>
                  )}

                  <td>{formatDate(booking.bookingDate)}</td>

                  <td>
                    <span
                      className={`booking-status status-${(
                        booking.status || "PENDING"
                      ).toLowerCase()}`}
                    >
                      {booking.status || "PENDING"}
                    </span>
                  </td>

                  {role === "OWNER" && (
                    <td>
                      {booking.status === "PENDING" ? (
                        <div className="booking-actions">
                          <button
                            type="button"
                            className="booking-approve"
                            disabled={updatingId === booking.id}
                            onClick={() => updateStatus(booking.id, "APPROVED")}
                          >
                            Approve
                          </button>

                          <button
                            type="button"
                            className="booking-reject"
                            disabled={updatingId === booking.id}
                            onClick={() => updateStatus(booking.id, "REJECTED")}
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="booking-completed">Processed</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default BookingSection;