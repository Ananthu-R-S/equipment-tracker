
import { useState } from "react";
import axios from "axios";

function Login({ onLogin, onRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/login",
        { username, password }
      );

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("username", response.data.username);

      onLogin();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">ET</div>

        <h1>Welcome Back</h1>
        <p>Sign in to your Equipment Tracker</p>

        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {message && <p className="login-error">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <div className="register-footer">
          Don't have an account?{" "}
          <button type="button" onClick={onRegister}>
            Create Account
          </button>
        </div>

        <div className="login-footer">
          Equipment Tracker Management System
        </div>
      </div>
    </div>
  );
}

export default Login;
