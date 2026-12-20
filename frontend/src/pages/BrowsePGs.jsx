
import { useState, useEffect } from "react";
import PGCard from "../components/PGCard";
import "./Home.css";
import "./BrowsePGs.css";
import apiRequest from "../services/api";

function BrowsePGs() {

  const [pgList, setPgList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all approved PG listings
  useEffect(() => {
  apiRequest("/api/pgs")
    .then((data) => {
      setPgList(data);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching PGs:", error);
      setError("Unable to load PG listings.");
      setLoading(false);
    });
}, []);

  return (
    <div className="pg-list">

      <h2>Browse PG Accommodations</h2>

      {loading && <p>Loading PG listings...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && pgList.length === 0 && (
        <p>No PG accommodations available.</p>
      )}

      <div className="pg-container">

        {pgList.map((pg) => (
          <PGCard
            key={pg.id}
            id={pg.id}
            name={pg.name}
            location={pg.location}
            rent={pg.rent}
            roomType={pg.roomType}
            facilities={pg.facilities}
            description={pg.description}
            ownerName={pg.ownerName}
            imageUrls={pg.imageUrls}
          />
        ))}

      </div>

    </div>
  );
}

export default BrowsePGs;
