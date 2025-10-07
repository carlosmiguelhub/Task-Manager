import React, { useState } from "react";
import { Form, Button, Col, Row } from "react-bootstrap";

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, desc, completed: false });
    setTitle("");
    setDesc("");
  };

  const handleBreakdown = () => {
    // Placeholder for AI breakdown logic
    console.log("AI breakdown requested for task:", title);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Task Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Enter description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </Form.Group>

      <Row>
        <Col>
          <Button type="submit" variant="primary" className="w-100">
            Add Task
          </Button>
        </Col>
        <Col>
          <Button variant="outline-secondary" className="w-100" onClick={handleBreakdown}>
            Breakdown with AI
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default TaskForm;
