import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import AnalyticsDashboard from "../component/AnalyticsDashboard";
import { auth, db } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

const AnalyticsPage = () => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
        fetchTasks(user.uid);
      } else {
        setUser(null);
        setTasks([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchTasks = async (uid) => {
    const q = query(collection(db, "tasks"), where("uid", "==", uid));
    const querySnapshot = await getDocs(q);
    const tasksData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setTasks(tasksData);
  };

  return (
    <Container className="mt-5">
      <Row>
        <Col>
          <h2 className="mb-4 text-center text-primary">Task Analytics</h2>
          <AnalyticsDashboard tasks={tasks} />
        </Col>
      </Row>
    </Container>
  );
};

export default AnalyticsPage;
