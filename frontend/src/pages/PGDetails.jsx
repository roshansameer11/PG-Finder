import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import apiRequest from "../services/api";
import "./PGDetails.css";


const API_BASE_URL = "http://localhost:8080";

function PGDetails() {
  const { pgId } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [pg, setPg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingError, setBookingError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    apiRequest(`/api/pgs/${pgId}`)
      .then((data) => {
        setPg(data);
        setActiveImage(0);
      })
      .catch((err) => {
        setError(err.message || "Unable to load PG details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [pgId]);

  async function handleBooking() {
    if (!user) return;

    if (user.role !== "USER") {
      setBookingError("Only user accounts can book a PG.");
      return;
    }

    setBookingLoading(true);
    setBookingError("");
    setBookingMessage("");

    try {
      await apiRequest(`/api/pgs/${pgId}/bookings`, {
        method: "POST",
      });

      setBookingMessage("Booking request submitted successfully. You can track it in your dashboard.");
    } catch (err) {
      setBookingError(err.message || "Unable to submit your booking.");
    } finally {
      setBookingLoading(false);
    }
  }

  if (loading) {
    return <div className="pg-details-container"><p>Loading PG details...</p></div>;
  }

  if (error || !pg) {
    return (
      <div className="pg-details-container">
        <h2>{error || "PG not found."}</h2>
        <Link to="/browse-pgs">Back to Browse PGs</Link>
      </div>
    );
  }

  const images = pg.imageUrls || [];

  return (
    <div className="pg-details-container">
      <Link to="/browse-pgs" className="back-link">
        ← Back to Browse PGs
      </Link>

      <div className="pg-details-layout">
        <section className="pg-details-gallery">
          {images.length > 0 ? (
            <>
              <img
                src={`${API_BASE_URL}${images[activeImage]}`}
                alt={pg.name}
                className="pg-main-image"
              />

              <div className="pg-thumbnail-list">
                {images.map((image, index) => (
                  <button
                    type="button"
                    key={`${image}-${index}`}
                    className={`pg-thumbnail ${activeImage === index ? "active" : ""}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img
                      src={`${API_BASE_URL}${image}`}
                      alt={`${pg.name} ${index + 1}`}
                    />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="pg-details-placeholder">
              No Images Available
            </div>
          )}
        </section>

        <section className="pg-details-information">
          <span className="pg-details-label">PG Accommodation</span>

          <h1>{pg.name}</h1>

          <h2 className="pg-details-rent">
            ₹{Number(pg.rent).toLocaleString("en-IN")}
            <span> / month</span>
          </h2>

          <div className="pg-details-section">
            <h3>Location</h3>
            <p>{pg.address}</p>
            <p>{pg.location}</p>
          </div>

          <div className="pg-details-section">
            <h3>Room Type</h3>
            <p>{pg.roomType}</p>
          </div>

          <div className="pg-details-section">
            <h3>Facilities</h3>
            <p>{pg.facilities || "No facilities information available."}</p>
          </div>

          <div className="pg-details-section">
            <h3>About This PG</h3>
            <p>{pg.description || "No description available."}</p>
          </div>

          <div className="pg-owner-information">
            <h3>Listed By</h3>
            <p>{pg.ownerName || "PG Owner"}</p>
          </div>

          {!user ? (
            <Link to="/login" className="pg-contact-link">
              Login to Book
            </Link>
          ) : user.role === "USER" ? (
            <button
              type="button"
              className="pg-contact-link pg-book-button"
              onClick={handleBooking}
              disabled={bookingLoading}
            >
              {bookingLoading ? "Submitting..." : "Book This PG"}
            </button>
          ) : (
            <p className="booking-note">
              PG booking is available through a regular user account.
            </p>
          )}

          {bookingMessage && (
            <p className="booking-success">{bookingMessage}</p>
          )}

          {bookingError && (
            <p className="booking-error">{bookingError}</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default PGDetails;