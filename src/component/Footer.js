import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer bg-dark text-white mt-auto">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0">&copy; 2023 Carlos Miguel B. Bermejo. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-center text-md-end mt-3 mt-md-0">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-white me-3">
              <FaFacebook size={24} />
            </a>
            <a href="https://www.github.com" target="_blank" rel="noopener noreferrer" className="text-white me-3">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white me-3">
              <FaLinkedin size={24} />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white">
              <FaInstagram size={24} />
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
