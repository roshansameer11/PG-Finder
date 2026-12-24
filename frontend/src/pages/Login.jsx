
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiRequest from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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

                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle-button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    title={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 3l18 18" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                        <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.5 9.5 7-.4 1-1.2 2.2-2.3 3.3" />
                        <path d="M6.2 6.2C3.9 7.7 2.7 9.8 2.5 12c1 2.5 4.5 7 9.5 7 1.3 0 2.5-.3 3.6-.8" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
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
