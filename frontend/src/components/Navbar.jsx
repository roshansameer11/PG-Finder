
import { Link, useNavigate } from "react-router-dom";
import NotificationBell from "./NotificationBell";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  const dashboardPath =
    user?.role === "ADMIN" ? "/admin" : "/dashboard";

  return (
    <nav className="navbar">
      <h2>
        <Link to="/">PG Finder</Link>
      </h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/browse-pgs">Browse PGs</Link></li>

        {token && user ? (
          <>
            <li><Link to={dashboardPath}>Dashboard</Link></li>

            {["USER", "OWNER"].includes(user.role) && (
              <li><NotificationBell /></li>
            )}

            <li className="welcome-user">
              Welcome, {user.name}
            </li>

            <li>
              <button
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
