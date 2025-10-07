import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Container, Row, Col, Navbar, Nav } from 'react-bootstrap';
import '../App.css';
import taskManagerImage from '../assets/Taskimage.png';

export default function LandingPage() {
  return (
    <div>
      <Navbar bg="light" expand="lg" className="shadow-sm position-fixed w-100" style={{ zIndex: 1030 }}>
        <Container>
          <Navbar.Brand as={Link} to="/">Task Master</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
            </Nav>
            <Nav>
              <Nav.Link as={Link} to="/login">
                <Button variant="primary">Login</Button>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <div id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '56px' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-center text-md-start">
              <h1 className="display-4 fw-bold">Welcome to Task Master</h1>
              <p className="lead">Your ultimate solution for managing tasks and boosting productivity.</p>
              <Link to="/login">
                <Button variant="primary" size="lg">
                  Get Started
                </Button>
              </Link>
            </Col>
            <Col md={6} className="text-center mt-4 mt-md-0">
              <img src={taskManagerImage} alt="Task Manager" className="img-fluid rounded" />
            </Col>
          </Row>
        </Container>
      </div>

      {/* "What is Task Master" Section */}
      <div id="about" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: '#f8f9fa' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-center">
              <img src="https://placehold.co/600x400/EEE/31343C?text=Feature+Image" alt="Task Master Features" className="img-fluid rounded" />
            </Col>
            <Col md={6} className="text-center text-md-start mt-4 mt-md-0">
              <h2 className="fw-bold">What is Task Master?</h2>
              <p className="lead">
                Task Master is a powerful and intuitive application designed to help you organize your life, one task at a time. Whether you're managing personal projects, a team, or just your daily to-do list, Task Master provides the tools you need to stay on track and achieve your goals.
              </p>
              <ul className="list-unstyled lead">
                <li><i className="bi bi-check-circle-fill text-primary me-2"></i>Create and manage tasks with ease</li>
                <li><i className="bi bi-check-circle-fill text-primary me-2"></i>Set due dates and priorities</li>
                <li><i className="bi bi-check-circle-fill text-primary me-2"></i>Track your progress with analytics</li>
                <li><i className="bi bi-check-circle-fill text-primary me-2"></i>Collaborate with your team</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}
