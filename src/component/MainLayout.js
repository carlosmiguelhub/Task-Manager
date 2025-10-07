import React from 'react';
import { Col, Row } from 'react-bootstrap';
import TopNavbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
  return (
    <div>
      <TopNavbar />
      <Row>
        <Col md={3} lg={2} className="d-none d-md-block">
          <Sidebar />
        </Col>
        <Col md={9} lg={10}>
          {children}
        </Col>
      </Row>
    </div>
  );
};

export default MainLayout;