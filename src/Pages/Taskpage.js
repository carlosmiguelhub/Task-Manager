import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import TaskForm from "../component/Taskform";
import TaskList from "../component/Tasklist";
import '../component/Taskpage.css';

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);

  // Create task
  const addTask = (task) => {
    setTasks([...tasks, { id: Date.now(), ...task }]);
  };

  // Update task
  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map((task) => (task.id === id ? updatedTask : task)));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <Container className="mt-5">
      <Card className="shadow-sm p-4">
        <Row>
          <Col md={4}>
            <h4 className="mb-3 text-primary">Add New Task</h4>
            <TaskForm addTask={addTask} />
          </Col>
          <Col md={8}>
            <h4 className="mb-3 text-success">Task List</h4>
            <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default TaskPage;
