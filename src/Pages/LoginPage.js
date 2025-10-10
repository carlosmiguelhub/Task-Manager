import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Auth.css";
import logo from "../assets/Taskimage.png";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // 🔹 Added loading state
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true); // 🔹 Start loading

    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false); // 🔹 Stop loading after process
    }
  };

  return (
    <div className="auth-wrapper" id="login">
      <div className="auth-card">
        <div className="auth-left">
          <h2>Welcome Back 👋</h2>
          <p className="subtitle">Login to your Task Master account</p>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p className="error">{error}</p>}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? <div className="spinner"></div> : "Login"}
            </button>
          </form>

          <p className="redirect-text">
            Don’t have an account? <a href="/register">Register</a>
          </p>
        </div>

        <div className="auth-right">
          <img src={logo} alt="Logo" className="auth-logo" />
        </div>
      </div>
    </div>
  );
};

export default Login;
