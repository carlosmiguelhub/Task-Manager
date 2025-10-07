import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import TaskForm from "../component/Taskform";
import TaskList from "../component/Tasklist";
import TopNavbar from "../component/Navbar";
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
} from "firebase/firestore";
import "../component/Taskpage.css";

const TaskPage = () => {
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
    }
  };

  const updateTask = async (id, updatedTask) => {
    const taskDoc = doc(db, "tasks", id);
    await updateDoc(taskDoc, updatedTask);
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, ...updatedTask } : task
      )
    );
  };

  const deleteTask = async (id) => {
    const taskDoc = doc(db, "tasks", id);
    await deleteDoc(taskDoc);
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div>
      <TopNavbar />
      <Container className="mt-5">
        <h2 className="mb-4 text-center text-primary">Task Management</h2>
        <Card className="shadow-sm p-4">
          <Row>
            <Col md={4}>
              <h4 className="mb-3 text-primary">Add New Task</h4>
              <TaskForm addTask={addTask} />
            </Col>
            <Col md={8}>
              <h4 className="mb-3 text-success">Task List</h4>
              <TaskList
                tasks={tasks}
                onComplete={(taskId) => updateTask(taskId, { completed: true })}
                onDelete={deleteTask}
              />
            </Col>
          </Row>
        </Card>
      </Container>
    </div>
  );
};

export default TaskPage;
