
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("USER");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleRegister(event) {
    event.preventDefault();

    setMessage("");
    setSuccess(false);
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            password,
            role,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setMessage(
        role === "OWNER"
          ? "Registration successful! Your account is waiting for admin approval."
          : data.message || "Registration successful!"
      );

      setSuccess(true);

      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setRole("USER");
      setShowPassword(false);

    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-page">

      <div className="register-decoration register-decoration-one"></div>
      <div className="register-decoration register-decoration-two"></div>

      <div className="register-layout">

        <div className="register-left">

          <div className="register-brand">
            <div className="register-brand-icon">PG</div>
            <h2>PG Finder</h2>
          </div>

          <div className="register-welcome">

            <span className="register-tag">JOIN PG FINDER</span>

            <h1>
              Your New
              <br />
              <span>Home Awaits.</span>
            </h1>

            <p>
              Create your account and discover comfortable
              and affordable PG accommodations.
            </p>

          </div>

          <div className="register-benefits">

            <div>
              <span>✓</span>
              Easy Registration
            </div>

            <div>
              <span>✓</span>
              Find Comfortable PGs
            </div>

            <div>
              <span>✓</span>
              Manage Your Bookings
            </div>

          </div>

        </div>

        <div className="register-right">

          <form className="register-form" onSubmit={handleRegister}>

            <div className="register-heading">
              <h2>Create Account</h2>
              <p>Fill in your details to get started.</p>
            </div>

            <div className="register-input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="register-input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="register-input-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>

            <div className="register-input-group">
              <label>Password</label>

              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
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

            <div className="register-input-group">
              <label>Register As</label>

              <select
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="USER">User</option>
                <option value="OWNER">PG Owner</option>
              </select>
            </div>

            <button
              type="submit"
              className="register-submit-button"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

            {message && (
              <p className={success ? "register-success" : "register-error"}>
                {message}
              </p>
            )}

            <div className="login-link">
              Already have an account?{" "}
              <Link to="/login">Login Here</Link>
            </div>

            <div className="register-footer">
              PG Finder • Your stay, your comfort.
            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Register;
