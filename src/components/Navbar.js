import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {

  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* BRAND */}
        <a href="#home" className="navbar-brand">
          TASK MASTER
        </a>

        {/* MENU ICON (mobile) */}
        <div className={`menu-icon ${isMenuOpen ? 'open' : ''}`} onClick={handleMenuToggle}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>

        {/* NAV LINKS */}
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item"><a href="/">Home</a></li>
          <li className="nav-item"><a href="#about">About</a></li>
          <li className="nav-item"><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
