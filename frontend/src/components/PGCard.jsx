
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiRequest from "../services/api";
import "./PGCard.css";

function PGCard(props) {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [favoriteMessage, setFavoriteMessage] = useState("");
  const [favoriteError, setFavoriteError] = useState("");

  const imageUrl = props.imageUrls?.length > 0
    ? `http://localhost:8080${props.imageUrls[0]}`
    : null;

  useEffect(() => {
    if (user?.role !== "USER") return;

    apiRequest("/api/favorites")
      .then((favorites) => {
        setIsFavorite(
          favorites.some((favorite) => favorite.pgId === props.id)
        );
      })
      .catch(() => {
        // Favorite status will remain unavailable if loading fails.
      });
  }, [props.id]);

  async function handleFavorite() {
    if (!user) {
      setFavoriteError("Please log in to save favorites.");
      return;
    }

    if (user.role !== "USER") {
      setFavoriteError("Only user accounts can save favorites.");
      return;
    }

    setFavoriteLoading(true);
    setFavoriteMessage("");
    setFavoriteError("");

    try {
      if (isFavorite) {
        await apiRequest(`/api/favorites/${props.id}`, {
          method: "DELETE",
        });

        setIsFavorite(false);
        setFavoriteMessage("Removed from favorites.");
      } else {
        await apiRequest(`/api/favorites/${props.id}`, {
          method: "POST",
        });

        setIsFavorite(true);
        setFavoriteMessage("Added to favorites.");
      }
    } catch (err) {
      setFavoriteError(err.message || "Unable to update favorites.");
    } finally {
      setFavoriteLoading(false);
    }
  }

  return (
    <div className="pg-card">
      {imageUrl ? (
        <img src={imageUrl} alt={props.name} className="pg-image" />
      ) : (
        <div className="pg-image-placeholder">No Image Available</div>
      )}

      <div className="pg-card-content">
        <h3>{props.name}</h3>
        <p>Location: {props.location}</p>
        <h4>Rent: ₹{props.rent}/month</h4>
        <p>Room Type: {props.roomType}</p>

        <div className="pg-card-actions">
          <Link to={`/pg/${props.id}`} className="pg-details-link">
            View Details
          </Link>

          {user?.role === "USER" && (
            <button
              type="button"
              className={`favorite-button ${isFavorite ? "favorited" : ""}`}
              onClick={handleFavorite}
              disabled={favoriteLoading}
            >
              {favoriteLoading
                ? "Please wait..."
                : isFavorite
                  ? "♥ Saved"
                  : "♡ Add to Favorites"}
            </button>
          )}
        </div>

        {favoriteMessage && (
          <p className="favorite-success">{favoriteMessage}</p>
        )}

        {favoriteError && (
          <p className="favorite-error">{favoriteError}</p>
        )}
      </div>
    </div>
  );
}

export default PGCard;
