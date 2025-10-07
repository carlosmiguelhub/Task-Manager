
import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';

const TaskStats = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h5 className="card-title mb-3">Task Count</h5>
        <Row>
          <Col>
            <div className="text-center">
              <p className="mb-0 fs-4 fw-bold">{totalTasks}</p>
              <span className="text-muted">Total Tasks</span>
            </div>
          </Col>
          <Col>
            <div className="text-center">
              <p className="mb-0 fs-4 fw-bold text-success">{completedTasks}</p>
              <span className="text-muted">Completed</span>
            </div>
          </Col>
          <Col>
            <div className="text-center">
              <p className="mb-0 fs-4 fw-bold text-warning">{pendingTasks}</p>
              <span className="text-muted">Pending</span>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default TaskStats;
