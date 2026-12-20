
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PGCard from "../components/PGCard";
import apiRequest from "../services/api";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [maxRent, setMaxRent] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const [filteredPGs, setFilteredPGs] = useState([]);
  const [pgList, setPgList] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/api/pgs")
      .then((data) => {
        setPgList(data);
      })
      .catch((error) => {
        console.error("Error fetching PGs:", error);
        setError("Unable to load PG listings. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    if (location.trim() === "" && maxRent === "") {
      setHasSearched(false);
      setSearchMessage("Please enter a location or maximum rent.");
      return;
    }

    const results = pgList.filter((pg) => {
      const searchLocation = location.trim().toLowerCase();

      const matchesLocation =
        searchLocation === "" ||
        (pg.location || "").toLowerCase().includes(searchLocation) ||
        (pg.address || "").toLowerCase().includes(searchLocation);

      const matchesRent =
        maxRent === "" || Number(pg.rent) <= Number(maxRent);

      return matchesLocation && matchesRent;
    });

    setFilteredPGs(results);
    setHasSearched(true);
    setSearchMessage(`${results.length} PG(s) found.`);
  }

  function handleClear() {
    setLocation("");
    setMaxRent("");
    setFilteredPGs([]);
    setSearchMessage("");
    setHasSearched(false);
  }

  const displayedPGs = hasSearched ? filteredPGs : pgList;

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-content">

          <span className="hero-tag">
            YOUR COMFORTABLE STAY STARTS HERE
          </span>

          <h1>
            Find Your Perfect
            <span> PG Accommodation</span>
          </h1>

          <p className="hero-description">
            Discover comfortable, affordable and convenient
            PG accommodations that feel like home.
          </p>

          {/* SEARCH SECTION */}
          <form className="home-search-box" onSubmit={handleSearch}>

            <div className="search-field">
              <label>Location</label>
              <input
                type="text"
                placeholder="Enter city or area"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>

            <div className="search-field">
              <label>Maximum Rent (₹)</label>
              <input
                type="number"
                min="0"
                placeholder="Enter your budget"
                value={maxRent}
                onChange={(event) => setMaxRent(event.target.value)}
              />
            </div>

            <button type="submit" className="home-search-button">
              Search PGs
            </button>

          </form>

          {searchMessage && (
            <p className="home-search-message">{searchMessage}</p>
          )}

          <div className="hero-highlights">
            <span>✓ Comfortable Rooms</span>
            <span>✓ Affordable Rent</span>
            <span>✓ Easy Booking</span>
          </div>

        </div>

        <div className="hero-decoration hero-decoration-one"></div>
        <div className="hero-decoration hero-decoration-two"></div>
      </section>

      {/* FEATURE SECTION */}
      <section className="home-benefits">

        <div className="benefit-item">
          <div className="benefit-icon">⌂</div>
          <div>
            <h3>Find Your Stay</h3>
            <p>Explore available PG accommodations.</p>
          </div>
        </div>

        <div className="benefit-item">
          <div className="benefit-icon">₹</div>
          <div>
            <h3>Budget Friendly</h3>
            <p>Find rooms within your budget.</p>
          </div>
        </div>

        <div className="benefit-item">
          <div className="benefit-icon">✓</div>
          <div>
            <h3>Easy Booking</h3>
            <p>Book your preferred accommodation.</p>
          </div>
        </div>

      </section>

      {/* PG LISTINGS */}
      <section className="home-listings" id="available-pgs">

        <div className="listings-heading">
          <div>
            <span className="section-tag">EXPLORE ACCOMMODATIONS</span>
            <h2>
              {hasSearched ? "Search Results" : "Available PG Accommodations"}
            </h2>
            <p>
              {hasSearched
                ? "Here are the PGs matching your search."
                : "Explore comfortable places for your next stay."}
            </p>
          </div>

          <button
            className="view-all-button"
            onClick={() => navigate("/browse-pgs")}
          >
            View All PGs →
          </button>
        </div>

        {loading ? (
          <div className="home-empty-state">
            <p>Loading available PG accommodations...</p>
          </div>
        ) : error ? (
          <div className="home-empty-state">
            <p>{error}</p>
          </div>
        ) : displayedPGs.length > 0 ? (

          <div className="home-pg-container">
            {displayedPGs.map((pg) => (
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

        ) : (
          <div className="home-empty-state">
            <div className="empty-icon">⌂</div>
            <h3>No PGs found</h3>
            <p>
              {hasSearched
                ? "Try changing your location or rent requirements."
                : "There are currently no available PG listings."}
            </p>
            {hasSearched && (
              <button onClick={handleClear} className="clear-search-button">
                Clear Search
              </button>
            )}
          </div>
        )}

        {!loading && !error && !hasSearched && pgList.length > 0 && (
          <div className="home-bottom-action">
            <button
              onClick={() => navigate("/browse-pgs")}
              className="browse-more-button"
            >
              Explore All PGs →
            </button>
          </div>
        )}

      </section>
      
    </div>
  );
}

export default Home;
