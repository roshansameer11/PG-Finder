
import { Link } from "react-router-dom";
import "./PGCard.css";

function PGCard(props) {
  const imageUrl = props.imageUrls?.length > 0
    ? `http://localhost:8080${props.imageUrls[0]}`
    : null;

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

        <Link to={`/pg/${props.id}`} className="pg-details-link">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default PGCard;
