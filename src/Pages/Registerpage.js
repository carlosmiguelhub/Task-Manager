// src/Pages/Registerpage.js
import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import "../App.css";
import Taskimage from "../assets/Taskimage.png"
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore"; // ✅ replace addDoc import
import '../App.css'

export default function Registerpage() {
 

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
       

    e.preventDefault();

     if (password !== confirmPassword) {
      
      alert("Passwords do not match!");
      return;
      
    }

    try {
           

      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      // Save extra info to Firestore
       await setDoc(doc(db, "users", user.uid), {
        
      uid: user.uid,
      fullName: name,
      email: email,
      phoneNumber: phone,
      createdAt: new Date(),
    });
    

      alert("Registration successful!");
    } catch (error) {
      alert(error.message);
    }
  };
  

  return (
    <div className="auth-container">
      <div className="auth-card shadow-lg d-flex flex-column flex-md-row align-items-stretch">
        <div className="auth-logo order-first order-md-last d-flex justify-content-center align-items-center">
          <img src={Taskimage} alt="Logo" className="logo-img" />
        </div>

        <div className="auth-form order-last order-md-first p-4 p-md-5">
          <h2 className="mb-4 fw-bold text-success text-center">Create Account</h2>

          <Form onSubmit={handleRegister}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" placeholder="Your name" className="modern-input" onChange={(e) => setName(e.target.value)} />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" placeholder="you@example.com" className="modern-input"  onChange={(e) => setEmail(e.target.value)} />
            </Form.Group>

                        {/* ✅ Added Phone Number */}
            <Form.Group controlId="phone" className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="tel" placeholder="Enter phone number"onChange={(e) => setPhone(e.target.value)}  />
            </Form.Group>


            <Form.Group className="mb-4" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Choose a password" className="modern-input"  onChange={(e) => setPassword(e.target.value)} />
            </Form.Group>

            {/* ✅ Added Confirm Password */}
            <Form.Group controlId="ConfirmPassword" className="mb-4">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control type="password" placeholder="Confirm password"  onChange={(e) => setConfirmPassword(e.target.value)} />
            </Form.Group>

            <Button className="w-100 modern-btn" type="submit">Register</Button>

            <div className="text-center mt-3">
              <a href="/" className="text-decoration-none">Already have an account? <strong>Login</strong></a>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
}
