import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDocs, collection, query, where } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./Auth.css";
import logo from "../assets/Taskimage.png";
import { useNavigate, Link } from "react-router-dom";




const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate(); // ✅ Initialize navigate


  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { name, email, phone, password, confirmPassword } = formData;

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // Check if email or phone already exist
      const emailCheck = query(collection(db, "users"), where("email", "==", email));
      const phoneCheck = query(collection(db, "users"), where("phone", "==", phone));
      const [emailSnap, phoneSnap] = await Promise.all([
        getDocs(emailCheck),
        getDocs(phoneCheck),
      ]);

      if (!emailSnap.empty) return setError("Email already exists!");
      if (!phoneSnap.empty) return setError("Phone number already exists!");

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name,
        email,
        phone,
        createdAt: new Date(),
      });

      setSuccess("Registration successful!");
      setFormData({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
    } catch (err) {
      console.error("Registration Error:", err);
      if (err.code === 'auth/email-already-in-use') {
        setError("An account with this email address already exists.");
      } else {
        setError("Registration failed. Please try again.");
      }
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-left">
          <h2>Create Account 📝</h2>
          <p className="subtitle">Join Task Master today</p>
          <form onSubmit={handleRegister}>
            <input name="name" type="text" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
            <input name="phone" type="text" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
            <input name="confirmPassword" type="password" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required />
            {error && <p className="error">{error}</p>}
            {success && <p className="success">{success}</p>}
            <button type="submit">Register</button>
          </form>
          <p className="redirect-text">
  Already have an account? <Link to="/login">Login</Link>
</p>
        </div>

        <div className="auth-right">
          <img src={logo} alt="Logo" className="auth-logo" />
        </div>
      </div>
    </div>
  );
};

export default Register;
