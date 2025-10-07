import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import TopNavbar from './Navbar';

const MainLayout = ({ children }) => {
  return (
    <div>
      <TopNavbar />
      <Container fluid className="main-container">
        <Row>
          <Col md={12}>
            {children}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default MainLayout;
