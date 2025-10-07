import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import AnalyticsDashboard from "../component/AnalyticsDashboard";
import TaskStats from "../component/TaskStats";
import { auth, db } from "../firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

const AnalyticsPage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchTasks(user.uid);
      } else {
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
        <Col md={9}>
          <AnalyticsDashboard tasks={tasks} />
        </Col>
        <Col md={3}>
          <TaskStats tasks={tasks} />
        </Col>
      </Row>
    </Container>
  );
};

export default AnalyticsPage;
