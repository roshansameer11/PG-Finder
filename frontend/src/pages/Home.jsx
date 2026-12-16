
import { useState, useEffect } from "react";
import PGCard from "../components/PGCard";
import "./Home.css";
import apiRequest from "../services/api";

function Home() {

  const [location, setLocation] = useState("");
  const [maxRent, setMaxRent] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [filteredPGs, setFilteredPGs] = useState([]);
  const [pgList, setPgList] = useState([]);

  // Fetch approved PG listings from Spring Boot
  useEffect(() => {
  apiRequest("/api/pgs")
    .then((data) => {
      setPgList(data);
      console.log("PG listings loaded:", data);
    })
    .catch((error) => {
      console.error("Error fetching PGs:", error);
      setSearchMessage("Unable to load PG listings.");
    });
}, []);
  // Search and filter PGs
  function handleSearch() {

    if (location.trim() === "" && maxRent === "") {
      setFilteredPGs([]);
      setSearchMessage("Please enter a location or maximum rent.");
      return;
    }

    const results = pgList.filter((pg) => {

      const matchesLocation =
        location.trim() === "" ||
        pg.location.toLowerCase().includes(location.trim().toLowerCase()) ||
        pg.address.toLowerCase().includes(location.trim().toLowerCase());

      const matchesRent =
        maxRent === "" || pg.rent <= Number(maxRent);

      return matchesLocation && matchesRent;

    });

    setFilteredPGs(results);
    setSearchMessage(`${results.length} PG(s) found.`);

  }

  // Clear search
  function handleClear() {

    setLocation("");
    setMaxRent("");
    setFilteredPGs([]);
    setSearchMessage("");

  }

  return (
    <div>

      <div className="home">

        <h1>Find Your Perfect PG</h1>

        <p>
          Discover comfortable and affordable PG
          accommodations near your location.
        </p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Enter location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />

          <input
            type="number"
            placeholder="Maximum rent"
            value={maxRent}
            onChange={(event) => setMaxRent(event.target.value)}
          />

          <button onClick={handleSearch}>
            Search PGs
          </button>

          <button onClick={handleClear}>
            Clear Search
          </button>

        </div>

        {searchMessage && (
          <p className="search-message">{searchMessage}</p>
        )}

      </div>

      <div className="pg-list">

        <h2>Available PG Accommodations</h2>

        <div className="pg-container">

          {filteredPGs.length > 0 ? (

            filteredPGs.map((pg) => (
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
              
            ))

          ) : (

            <p>
              {searchMessage === ""
                ? "Search to view available PGs."
                : searchMessage === "Please enter a location or maximum rent."
                  ? "Enter search details to find PGs."
                  : searchMessage === "Unable to load PG listings."
                    ? searchMessage
                    : "No PGs found."
              }
            </p>

          )}

        </div>

      </div>

    </div>
  );
}

export default Home;
