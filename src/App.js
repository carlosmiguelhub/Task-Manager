import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Pages/LoginPage";
import Register from "./Pages/RegisterPage";
import Dashboard from "./Pages/Dashboard";
import Board from "./Pages/Boardview";
import Boardview from "./Pages/Boardview";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardAnalytics from "./Pages/DashboardAnalytics";
import LandingPage from "./Pages/Landingpage";




function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/board"
          element={
            <ProtectedRoute>
              <Board />
            </ProtectedRoute>
          }
        />
      <Route
  path="/board/:id"
  element={
    <ProtectedRoute>
      <Boardview />
    </ProtectedRoute>
  }
/>

        <Route
  path="/dashboard-analytics"
  element={
    <ProtectedRoute>
      <DashboardAnalytics />
    </ProtectedRoute>
  }
/>
       
      </Routes>
    </Router>
  );
}

export default App;
