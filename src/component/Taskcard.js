import React from "react";
import { Card, Button, Badge } from "react-bootstrap";

const TaskCard = ({ task, onComplete, onDelete }) => {
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "High":
        return <Badge bg="danger">High</Badge>;
      case "Medium":
        return <Badge bg="warning">Medium</Badge>;
      case "Low":
        return <Badge bg="success">Low</Badge>;
      default:
        return <Badge bg="secondary">{priority}</Badge>;
    }
  };

  return (
    <Card className={`mb-3 shadow-sm task-card priority-${task.priority?.toLowerCase()}`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <Card.Title className={task.completed ? "text-decoration-line-through" : ""}>
              {task.title}
            </Card.Title>
            <Card.Text>{task.desc}</Card.Text>
          </div>
          <div className="d-flex flex-column align-items-end">
            {getPriorityBadge(task.priority)}
            {task.dueDate && <small className="text-muted">Due: {task.dueDate}</small>}
          </div>
        </div>
        <div className="mt-3 d-flex justify-content-end">
          {!task.completed && (
            <Button variant="outline-success" size="sm" className="me-2" onClick={() => onComplete(task.id)}>
              Complete
            </Button>
          )}
          <Button variant="outline-danger" size="sm" onClick={() => onDelete(task.id)}>
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TaskCard;
