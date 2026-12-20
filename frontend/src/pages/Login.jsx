
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiRequest from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const data = await apiRequest("/api/users/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!data.token) {
        throw new Error("Login failed. Token not received.");
      }

      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: data.name,
          email: data.email,
          role: data.role,
          ownerStatus: data.ownerStatus,
        })
      );

      setMessage("Login successful! Welcome back.");

      navigate("/browse-pgs");
    } catch (error) {
      setMessage(error.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-decoration decoration-one"></div>
      <div className="login-decoration decoration-two"></div>

      <div className="login-container">

        <div className="login-left">
          <div className="login-brand">
            <div className="brand-icon">PG</div>
            <h2>PG Finder</h2>
          </div>

          <div className="login-welcome">
            <span className="welcome-tag">WELCOME BACK</span>

            <h1>
              Find Your
              <br />
              <span>Perfect Stay.</span>
            </h1>

            <p>
              Your comfortable stay is just one login away.
              Discover PG accommodations that feel like home.
            </p>
          </div>

          <div className="login-features">
            <div className="feature-item">
              <span>✓</span>
              Easy PG Search
            </div>

            <div className="feature-item">
              <span>✓</span>
              Comfortable Accommodation
            </div>

            <div className="feature-item">
              <span>✓</span>
              Simple Booking
            </div>
          </div>
        </div>

        <div className="login-right">
          <div className="login-form-wrapper">

            <div className="login-heading">
              <h2>Login</h2>
              <p>Enter your details to access your account.</p>
            </div>

            <form onSubmit={handleLogin}>

              <div className="login-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="login-input-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {message && (
                <p className="login-message">{message}</p>
              )}

              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login to Account"}
              </button>

            </form>

            <div className="login-register">
              <p>
                Don't have an account?{" "}
                <Link to="/register">Create Account</Link>
              </p>
            </div>

            <div className="login-footer">
              <span>PG Finder</span>
              <span>•</span>
              <span>Your stay, your comfort.</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
