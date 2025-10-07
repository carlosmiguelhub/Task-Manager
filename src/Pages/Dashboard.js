import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
// import Sidebar from '../component/Sidebar';
import TopNavbar from '../component/Navbar';
import { Container, Row, Col, Card } from 'react-bootstrap';
import '../component/Dashboard.css'


const Dashboard = () => {

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        
        navigate("/login"); // redirect if not logged in
        
      } else {
        setUser(currentUser);
        
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };


  return (
    <div>
  <TopNavbar />
  <Container fluid className="dashboard-row">
    <h3 className="dashboard-heading mb-4 ps-1 py-2"> <b>Dashboard:</b> Task Overview </h3>
    <Row>
      <Col md={4}>
        <Card className="mb-4 shadow-sm dashboard-card">
          <Card.Body>
            <Card.Title>Total Tasks</Card.Title>
            <Card.Text>120</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="mb-4 shadow-sm dashboard-card">
          <Card.Body>
            <Card.Title>Completed</Card.Title>
            <Card.Text>80</Card.Text>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4}>
        <Card className="mb-4 shadow-sm dashboard-card">
          <Card.Body>
            <Card.Title>Pending</Card.Title>
            <Card.Text>40</Card.Text>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Container>
</div>

  );
};

export default Dashboard;
