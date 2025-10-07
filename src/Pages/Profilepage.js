import React, { useEffect, useState } from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { getAuth } from "firebase/auth";
import { doc, getDoc, getFirestore, collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";
import "../component/Profilepage.css";

const ProfilePage = () => {
  const auth = getAuth();
  const db = getFirestore();
  const [userData, setUserData] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDataAndActivities = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          // Fetch user data
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            setError("No profile data found for the current user.");
          }

          // Fetch user activities
          const activitiesQuery = query(
            collection(db, "activities"),
            where("uid", "==", user.uid),
            orderBy("timestamp", "desc"),
            limit(10)
          );
          const activitiesSnapshot = await getDocs(activitiesQuery);
          const activitiesData = activitiesSnapshot.docs.map((doc) => doc.data());
          setActivities(activitiesData);

        } catch (err) {
          console.error("Error fetching data:", err);
          setError(err.message); // Set the specific error message from Firebase
        } finally {
          setLoading(false);
        }
      } else {
        setError("You are not logged in. Please log in to view your profile.");
        setLoading(false);
      }
    };

    const unsubscribe = auth.onAuthStateChanged((user) => {
      fetchUserDataAndActivities();
    });

    return () => unsubscribe();
  }, [auth, db]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4>Loading your profile...</h4>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 text-center">
        <div>
          <h4>An error occurred:</h4>
          <p>{error}</p> 
          {!auth.currentUser && (
            <Link to="/">
              <Button variant="primary" className="mt-3">Go to Login</Button>
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <Container fluid className="mt-3">
      <Row>
        <Col md={3}>
          <Card className="shadow rounded-2 border-0 profile-card text-center">
            <div className="text-center" style={{ padding: "1.5rem" }}>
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
              <p className="mb-1">
                <strong>Phone:</strong> {userData.phoneNumber}
              </p>
              <p className="mb-3">
                <strong>Joined:</strong>{" "}
                {userData.createdAt
                  ? new Date(
                      userData.createdAt.seconds * 1000
                    ).toLocaleDateString()
                  : "N/A"}
              </p>
              <Button variant="success" className="rounded-pill px-4">
                Edit Profile
              </Button>
              <Button
                variant="danger"
                className="rounded-pill px-4 ms-2"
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
        <Col md={9}>
          <Card className="shadow rounded-2 border-0 p-4">
            <h5 className="mb-3">Recent Activities</h5>
            {activities.length > 0 ? (
              <div className="activities-list">
                <ul className="list-group list-group-flush">
                  {activities.map((activity, index) => (
                    <li key={index} className="list-group-item">
                      {activity.message}
                      <br />
                      <small className="text-muted">
                        {new Date(activity.timestamp?.seconds * 1000).toLocaleString()}
                      </small>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>No recent activities to show.</p>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProfilePage;
