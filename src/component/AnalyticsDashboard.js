import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const AnalyticsDashboard = ({ tasks }) => {
  // Data for tasks by priority
  const priorityData = {
    labels: ["High", "Medium", "Low"],
    datasets: [
      {
        data: [
          tasks.filter((t) => t.priority === "High").length,
          tasks.filter((t) => t.priority === "Medium").length,
          tasks.filter((t) => t.priority === "Low").length,
        ],
        backgroundColor: ["#dc3545", "#ffc107", "#198754"],
      },
    ],
  };

  // Data for tasks by status
  const statusData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [
          tasks.filter((t) => t.completed).length,
          tasks.filter((t) => !t.completed).length,
        ],
        backgroundColor: ["#198754", "#ffc107"],
      },
    ],
  };

  return (
    <Row>
      <Col md={6}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Tasks by Priority</Card.Title>
            <Pie data={priorityData} />
          </Card.Body>
        </Card>
      </Col>
      <Col md={6}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title>Tasks by Status</Card.Title>
            <Bar data={statusData} />
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default AnalyticsDashboard;
