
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

  // Review states
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewError, setReviewError] = useState("");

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

  async function loadReviews() {
    setReviewsLoading(true);

    try {
      const [reviewData, ratingData] = await Promise.all([
        apiRequest(`/api/pgs/${pgId}/reviews`),
        apiRequest(`/api/pgs/${pgId}/rating`),
      ]);

      setReviews(reviewData || []);
      setAverageRating(Number(ratingData) || 0);
    } catch (err) {
      setReviewError(err.message || "Unable to load reviews.");
    } finally {
      setReviewsLoading(false);
    }
  }

  useEffect(() => {
    setReviews([]);
    setAverageRating(0);
    setReviewError("");
    loadReviews();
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

      setBookingMessage(
        "Booking request submitted successfully. You can track it in your dashboard."
      );
    } catch (err) {
      setBookingError(err.message || "Unable to submit your booking.");
    } finally {
      setBookingLoading(false);
    }
  }

  async function handleReviewSubmit(event) {
    event.preventDefault();

    if (!user || user.role !== "USER") {
      setReviewError("Please log in with a user account to submit a review.");
      return;
    }

    if (!reviewComment.trim()) {
      setReviewError("Please enter a comment.");
      return;
    }

    setReviewSubmitting(true);
    setReviewError("");
    setReviewMessage("");

    try {
      await apiRequest(`/api/pgs/${pgId}/reviews`, {
        method: "POST",
        body: JSON.stringify({
          rating: reviewRating,
          comment: reviewComment.trim(),
        }),
      });

      setReviewComment("");
      setReviewRating(5);
      setReviewMessage("Your review was submitted successfully.");

      await loadReviews();
    } catch (err) {
      setReviewError(err.message || "Unable to submit your review.");
    } finally {
      setReviewSubmitting(false);
    }
  }

  function renderStars(rating) {
    const value = Math.round(Number(rating) || 0);

    return (
      <span className="review-stars" aria-label={`${value} out of 5 stars`}>
        {"★".repeat(value)}
        {"☆".repeat(5 - value)}
      </span>
    );
  }

  if (loading) {
    return (
      <div className="pg-details-container">
        <p>Loading PG details...</p>
      </div>
    );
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
                    className={`pg-thumbnail ${
                      activeImage === index ? "active" : ""
                    }`}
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

          <div className="pg-details-rating">
            {renderStars(averageRating)}
            <span>
              {averageRating.toFixed(1)} / 5 ({reviews.length} reviews)
            </span>
          </div>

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

      {/* Reviews and Ratings */}
      <section className="pg-reviews-section">
        <h2>Reviews & Ratings</h2>

        <div className="pg-review-summary">
          <strong>{averageRating.toFixed(1)}</strong>
          <div>
            {renderStars(averageRating)}
            <p>Based on {reviews.length} reviews</p>
          </div>
        </div>

        {user?.role === "USER" ? (
          <form className="review-form" onSubmit={handleReviewSubmit}>
            <h3>Write Your Review</h3>

            <label>Give Your Rating</label>

            <div className="review-rating-selector">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={
                    star <= reviewRating ? "rating-star selected" : "rating-star"
                  }
                  onClick={() => setReviewRating(star)}
                  aria-label={`Rate ${star} out of 5`}
                  aria-pressed={reviewRating === star}
                >
                  ★
                </button>
              ))}
            </div>

            <label htmlFor="reviewComment">Your Comment</label>

            <textarea
              id="reviewComment"
              value={reviewComment}
              onChange={(event) => setReviewComment(event.target.value)}
              placeholder="Share your experience about this PG..."
              rows={4}
              maxLength={1000}
              required
            />

            <button
              type="submit"
              className="submit-review-button"
              disabled={reviewSubmitting}
            >
              {reviewSubmitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : !user ? (
          <p>
            <Link to="/login">Login</Link> with a user account to write a review.
          </p>
        ) : (
          <p className="booking-note">
            Only regular user accounts can submit reviews.
          </p>
        )}

        {reviewMessage && (
          <p className="booking-success">{reviewMessage}</p>
        )}

        {reviewError && (
          <p className="booking-error">{reviewError}</p>
        )}

        <div className="pg-review-list">
          <h3>Customer Reviews</h3>

          {reviewsLoading ? (
            <p>Loading reviews...</p>
          ) : reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review this PG!</p>
          ) : (
            reviews.map((review) => (
              <article className="pg-review-card" key={review.id}>
                <div className="review-card-header">
                  <strong>{review.userName}</strong>
                  {renderStars(review.rating)}
                </div>

                <p>{review.comment}</p>

                <small>
                  {review.createdAt
                    ? new Date(review.createdAt).toLocaleString("en-IN")
                    : ""}
                </small>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default PGDetails;
