import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="bg-dark text-white vh-100 p-3 sidebar">
      <h5 className="text-center mb-4">Menu</h5>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/dashboard" className="text-white">🏠 Dashboard</Nav.Link>
        <Nav.Link as={Link} to="/tasks" className="text-white">📝 Tasks</Nav.Link>
        <Nav.Link as={Link} to="/profile" className="text-white">👤 Profile</Nav.Link>
        <Nav.Link as={Link} to="/settings" className="text-white">⚙ Settings</Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
