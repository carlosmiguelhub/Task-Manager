import React, { useState } from "react";
import { Form, Button, Col, Row, ListGroup, Card } from "react-bootstrap";

// This is a placeholder for a real AI service.
const breakdownTaskWithAI = async (taskTitle) => {
  console.log(`Breaking down task: ${taskTitle}`);
  // In a real app, this would make an API call to an AI service.
  // For now, we'll simulate a response with a delay.
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return [
    `Define project scope for '${taskTitle}'`,
    `Create a timeline for '${taskTitle}'`,
    `Allocate resources for '${taskTitle}'`,
    `Set up a communication plan for '${taskTitle}'`,
  ];
};

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [subTasks, setSubTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, desc, priority, dueDate, completed: false });
    setTitle("");
    setDesc("");
    setPriority("Medium");
    setDueDate("");
    setSubTasks([]);
  };

  const handleBreakdown = async () => {
    if (!title.trim()) return;
    setIsLoading(true);
    const generatedSubTasks = await breakdownTaskWithAI(title);
    setSubTasks(generatedSubTasks);
    setIsLoading(false);
  };

  const addSubTask = (subTaskTitle) => {
    addTask({ title: subTaskTitle, desc: `Sub-task of: ${title}`, completed: false, priority: 'Medium', dueDate: '' });
    setSubTasks(subTasks.filter(st => st !== subTaskTitle));
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Task Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter a large task to break down"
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

      <Row className="mb-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Priority</Form.Label>
            <Form.Select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Due Date</Form.Label>
            <Form.Control type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col>
          <Button type="submit" variant="primary" className="w-100">
            Add Task
          </Button>
        </Col>
        <Col>
          <Button
            variant="outline-secondary"
            className="w-100"
            onClick={handleBreakdown}
            disabled={isLoading || !title.trim()}
          >
            {isLoading ? "Breaking down..." : "Breakdown with AI"}
          </Button>
        </Col>
      </Row>

      {subTasks.length > 0 && (
        <Card className="mt-4">
          <Card.Header>Suggested Sub-tasks</Card.Header>
          <ListGroup variant="flush">
            {subTasks.map((subTask, index) => (
              <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
                {subTask}
                <Button variant="outline-success" size="sm" onClick={() => addSubTask(subTask)}>
                  Add
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card>
      )}
    </Form>
  );
};

export default TaskForm;
