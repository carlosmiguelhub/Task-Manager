import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "../firebase";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "../Pages/DashboardAnalytic.css";

const DashboardAnalytics = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchAllTasks = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const boardsSnap = await getDocs(collection(db, "boards"));
      let allTasks = [];

      for (const board of boardsSnap.docs) {
        const boardData = board.data();
        if (boardData.createdBy === user.uid) {
          const tasksSnap = await getDocs(collection(db, "boards", board.id, "tasks"));
          allTasks = [...allTasks, ...tasksSnap.docs.map((doc) => doc.data())];
        }
      }

      setTasks(allTasks);
    };

    fetchAllTasks();
  }, []);

  // === Prepare chart data ===
  const totalTasks = tasks.length;

  const statusData = [
    { name: "Pending", value: tasks.filter((t) => t.status === "Pending").length },
    { name: "In Progress", value: tasks.filter((t) => t.status === "In Progress").length },
    { name: "Done", value: tasks.filter((t) => t.status === "Done").length },
  ];

  const priorityData = [
    { name: "Low", value: tasks.filter((t) => t.priority === "Low").length },
    { name: "Normal", value: tasks.filter((t) => t.priority === "Normal").length },
    { name: "High", value: tasks.filter((t) => t.priority === "High").length },
  ];

  const COLORS = ["#f87171", "#facc15", "#4ade80"];

  return (
    <div className="analytics-container" id="Analytic">
      <h1>📊 Dashboard Analytics</h1>
      <p className="subtext">Visual summary of your boards and tasks.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div className="stat-card">
          <h3>Completion Rate</h3>
          <p>
            {totalTasks
              ? ((statusData.find((s) => s.name === "Done").value / totalTasks) * 100).toFixed(1) + "%"
              : "0%"}
          </p>
        </div>
      </div>

      <div className="charts-grid">
        {/* Status Pie Chart */}
        <div className="chart-card">
          <h3>Tasks by Status</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={90}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Bar Chart */}
        <div className="chart-card">
          <h3>Tasks by Priority</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardAnalytics;
