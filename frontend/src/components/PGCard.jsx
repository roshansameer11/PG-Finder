import "./PGCard.css";
function PGCard(props) {

  return (
    <div className="pg-card">

      <h3>{props.name}</h3>

      <p>Location: {props.location}</p>

      <h4>Rent: ₹{props.rent}/month</h4>

      <p>Room Type: {props.roomType}</p>

      <button>View Details</button>

    </div>
  );

}

export default PGCard;
