import React from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import "./DashNavbar.css";

const DashNavbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="dash-navbar">
      <div
        className="dash-navbar-left"
        onClick={() => navigate("/dashboard")}
      >
        <h2>Task Master</h2>
      </div>

      <div className="dash-navbar-right">
        <div
          className="profile-icon"
          onClick={() => navigate("/profile")}
          title="Profile"
        >
          <User size={20} />
        </div>
      </div>
    </nav>
  );
};

export default DashNavbar;
