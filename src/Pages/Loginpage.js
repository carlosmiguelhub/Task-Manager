// src/Pages/Loginpage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button } from "react-bootstrap";
import "../App.css";
import Taskimage from "../assets/Taskimage.png";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Loginpage() {
  const [loading, setLoading] = useState(false);
  const Navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await signInWithEmailAndPassword(auth, email, password);
      Navigate("/Dashboard");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="auth-container">
        {loading && <div className="loading-overlay">Loading...</div>}
        <div className="auth-card shadow-lg d-flex flex-column flex-md-row align-items-stretch">
          <div className="auth-logo order-first order-md-last d-flex justify-content-center align-items-center">
            <img src={Taskimage} alt="Logo" className="logo-img" />
          </div>
          <div className="auth-form order-last order-md-first p-4 p-md-5">
            <h2 className="mb-4 fw-bold text-primary text-center">Task Master</h2>
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  className="modern-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-4" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type={showPassword ? "text" : "password"}
                  placeholder="Your password"
                  className="modern-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3" controlId="showPassword">
                <Form.Check
                  type="checkbox"
                  label="Show Password"
                  onChange={() => setShowPassword(!showPassword)}
                />
              </Form.Group>
              <Button className="w-100 modern-btn" type="submit">
                Sign In
              </Button>
              <div className="text-center mt-3">
                <a href="/register" className="text-decoration-none">
                  Don't have an account? <strong>Register</strong>
                </a>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
