
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import apiRequest from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();

    setMessage("");
    setLoading(true);

    try {
  const data = await apiRequest("/api/users/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (!data.token) {
    throw new Error("Login response does not contain a JWT token.");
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

  setMessage("Login successful!");
  if (data.role === "ADMIN") {
  navigate("/admin");
} else {
  navigate("/dashboard");
}
} catch (error) {
  setMessage(error.message || "Something went wrong.");
} finally {
  setLoading(false);
}
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h1>Login to PG Finder</h1>

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && <p className="login-message">{message}</p>}

        <p className="register-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
