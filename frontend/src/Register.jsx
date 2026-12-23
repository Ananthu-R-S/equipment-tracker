import { useState } from "react";
import axios from "axios";

function Register({ onRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/register",
        { username, password }
      );

      setMessage(response.data.message);
      onRegister();

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">ET</div>

        <h1>Create Account</h1>
        <p>Register to manage your equipment</p>

        <form onSubmit={handleRegister}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />

          {message && <p className="login-error">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <div className="register-footer">
          Already have an account?{" "}
          <button type="button" onClick={onRegister}>
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;