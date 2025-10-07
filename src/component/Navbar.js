import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Bell, BellFill } from "react-bootstrap-icons";
import "./Navbar.css"; // for custom styles

const NavigationBar = ({ hasNotification }) => {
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
            
            <Nav.Link as={Link} to="/dashboard" className="nav-item-custom">
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/tasks" className="nav-item-custom">
              Tasks
            </Nav.Link>
            <Nav.Link as={Link} to="/profile" className="icon-only-link position-relative d-flex align-items-center">
             <i className="bi bi-person-square fs-3 ms-5"></i>
             <span className="link-text ms-2">Profile</span>
            </Nav.Link>
            <Nav.Link as={Link} to="/notifications" className="icon-only-link">
              {hasNotification ? <BellFill size={20} /> : <Bell size={20} />}
              <span className="link-text">Notifications</span>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
