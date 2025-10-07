import React, { useEffect, useState } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import { getAuth } from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import "./Profilepage.css";


const Usercard = () => {
  const auth = getAuth();
  const db = getFirestore();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserData(docSnap.data());
        }
      }
    };
    fetchUserData();
  }, [auth, db]);

  if (!userData) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4>Loading your profile...</h4>
      </div>
    );
  }

  return (
   
    <div  className="container-fluid p-0">
      <Row>
        {/* LEFT SIDE - PROFILE CARD */}
        <Col md={12} lg={12 }>
          <Card className="shadow rounded-4 border-0 p-0 profile-card text-center " >
            <div className="text-center " style={{padding:"2rem"}}>
              <img
                src={
                  userData.photoURL ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt="User avatar"
                className="rounded-circle border shadow-sm"
                width="100"
                height="100"
              />
              <h5 className="mt-3 mb-0 fw-bold">{userData.fullName}</h5>
              <small className="text-muted">{userData.email}</small>
              <hr />
              <p className="mb-1"><strong>Phone:</strong> {userData.phoneNumber}</p>
              <p className="mb-3">
                <strong>Joined:</strong>{" "}
                {userData.createdAt
                  ? new Date(userData.createdAt.seconds * 1000).toLocaleDateString()
                  : "N/A"}
              </p>
              <Button variant="success" className="rounded-pill px-4">
    Edit Profile
  </Button>
  
  <Button

    variant="danger"
    className="rounded-pill px-4"
    onClick={async () => {
      try {
        await auth.signOut();
        window.location.href = "/"; // redirect to login page
      } catch (error) {
        console.log("Logout error:", error);
      }
    }}
  >
    Logout
  </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Usercard;