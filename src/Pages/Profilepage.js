import React, { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import TopNavbar from '../component/Navbar'; // make sure the path is correct
import { Container, Card, ListGroup } from 'react-bootstrap';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = auth.currentUser;

        if (user) {
          const userDoc = await getDoc(doc(db, 'users', user.uid));

          if (userDoc.exists()) {
            setUser(userDoc.data());
          }
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return <div>Loading...</div>; // or a loading spinner
  }

  return (
    <div>
      <TopNavbar />
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Card className="w-100 shadow-lg profile-card" style={{ maxWidth: '600px' }}>
          <Card.Header as="h3" className="text-center fw-bold">User Profile</Card.Header>
          <Card.Body>
            {user ? (
              <ListGroup variant="flush">
                <ListGroup.Item><strong>Full Name:</strong> {user.fullName}</ListGroup.Item>
                <ListGroup.Item><strong>Email:</strong> {user.email}</ListGroup.Item>
                <ListGroup.Item><strong>Phone Number:</strong> {user.phoneNumber}</ListGroup.Item>
              </ListGroup>
            ) : (
              <div className="text-center">No user data found.</div>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default ProfilePage;
