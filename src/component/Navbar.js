import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Navbar.css"; // for custom styles

const NavigationBar = () => {
  return (
    <Navbar
      expand="lg"
      className="navbar-custom shadow-sm py-0"
      sticky="top"
      collapseOnSelect
    >
      <Container>
        <Navbar.Brand as={Link} to="" className="fw-bold fs-4 brand-text">
          Task<span>Master</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            
            <Nav.Link as={Link} to="/Dashboard" className="nav-item-custom">
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/task" className="nav-item-custom">
              Task
            </Nav.Link>
            <Nav.Link as={Link} to="/Profilepage" className="icon-only-link position-relative d-flex align-items-center">
             <i className="bi bi-person-square fs-3 ms-5"></i>
             <span className="link-text ms-2">Profile</span>
              
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
