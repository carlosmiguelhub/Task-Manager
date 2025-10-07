import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import TaskCreation from "../component/TaskCreation";
import TaskListContainer from "../component/TaskListContainer";
import { auth, db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import "../component/Taskpage.css";

const TaskPage = ({ onTaskCreated }) => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
        fetchTasks(user.uid);
      } else {
        setUser(null);
        setTasks([]);
        navigate("/login");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const fetchTasks = async (uid) => {
    const q = query(collection(db, "tasks"), where("uid", "==", uid));
    const querySnapshot = await getDocs(q);
    const tasksData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setTasks(tasksData);
  };

  const addTask = async (task) => {
    if (user) {
      const docRef = await addDoc(collection(db, "tasks"), {
        ...task,
        uid: user.uid,
      });
      setTasks([...tasks, { id: docRef.id, ...task, uid: user.uid }]);

      // Add a corresponding activity to the 'activities' collection
      await addDoc(collection(db, "activities"), {
        uid: user.uid,
        activityType: "TASK_CREATED",
        message: `You created a new task: \"${task.title}\" `,
        timestamp: serverTimestamp(),
      });

      if (onTaskCreated) {
        onTaskCreated();
      }
    }
  };

  const updateTask = async (taskToComplete) => {
    const taskDoc = doc(db, "tasks", taskToComplete.id);
    await updateDoc(taskDoc, { completed: true });

    await addDoc(collection(db, "activities"), {
        uid: user.uid,
        activityType: "TASK_COMPLETED",
        message: `You completed a task: \"${taskToComplete.title}\" `,
        timestamp: serverTimestamp(),
    });

    setTasks(
      tasks.map((task) =>
        task.id === taskToComplete.id ? { ...task, completed: true } : task
      )
    );
  };

  const deleteTask = async (taskToDelete) => {
    const taskDoc = doc(db, "tasks", taskToDelete.id);
    await deleteDoc(taskDoc);
    setTasks(tasks.filter((task) => task.id !== taskToDelete.id));

    await addDoc(collection(db, "activities"), {
        uid: user.uid,
        activityType: "TASK_DELETED",
        message: `You deleted a task: \"${taskToDelete.title}\" `,
        timestamp: serverTimestamp(),
    });
  };

  return (
    <div>
      <Container fluid className="mt-3 px-2">
        <Row>
          <Col md={4}>
            <TaskCreation addTask={addTask} />
          </Col>
          <Col md={8}>
            <TaskListContainer
              tasks={tasks}
              onComplete={updateTask}
              onDelete={deleteTask}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TaskPage;
