import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT: SOCIAL ICONS */}
        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
        </div>

        {/* CENTER: COPYRIGHT */}
        <div className="footer-center">
          <p>Task Master © 2025 — All Rights Reserved</p>
        </div>

        {/* RIGHT: NAME */}
        <div className="footer-right">
          <p><strong>CARLOS MIGUEL B. BERMEJO</strong> — MIT 1</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
