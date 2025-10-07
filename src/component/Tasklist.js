import React, { useState } from "react";
import { Form, Row, Col, InputGroup } from "react-bootstrap";
import TaskCard from "./Taskcard";

const TaskList = ({ tasks, onComplete, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPriority = filterPriority === "All" || task.priority === filterPriority;
    const matchStatus = filterStatus === "All" || (filterStatus === "Completed" && task.completed) || (filterStatus === "Pending" && !task.completed);
    return matchSearch && matchPriority && matchStatus;
  });

  return (
    <div>
      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={3}>
          <Form.Select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </Form.Select>
        </Col>
      </Row>

      <div className="task-list-scroll">
        {filteredTasks.length === 0 ? (
          <p className="text-muted">No tasks match your filters. Try something else!</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard 
              key={task.id}
              task={task}
              onComplete={onComplete}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
