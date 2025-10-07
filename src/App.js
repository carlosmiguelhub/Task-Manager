import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LandingPage from "./Pages/LandingPage";
import Loginpage from "./Pages/Loginpage";
import Registerpage from "./Pages/Registerpage";
import Dashboard from "./Pages/Dashboard";
import TaskPage from "./Pages/Taskpage";
import ProfilePage from "./Pages/Profilepage";
import AnalyticsPage from "./Pages/AnalyticsPage";
import MainLayout from "./component/MainLayout";

function App() {
  const [hasNotification, setHasNotification] = useState(false);

  const handleTaskCreated = () => {
    setHasNotification(true);
    setTimeout(() => {
      setHasNotification(false);
    }, 5000); // Notification disappears after 5 seconds
  };

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Loginpage />} />
          <Route path="/register" element={<Registerpage />} />
          <Route
            path="/dashboard"
            element={
              <MainLayout hasNotification={hasNotification}>
                <Dashboard />
              </MainLayout>
            }
          />
          <Route
            path="/tasks"
            element={
              <MainLayout hasNotification={hasNotification}>
                <TaskPage onTaskCreated={handleTaskCreated} />
              </MainLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <MainLayout hasNotification={hasNotification}>
                <ProfilePage />
              </MainLayout>
            }
          />
          <Route
            path="/analytics"
            element={
              <MainLayout hasNotification={hasNotification}>
                <AnalyticsPage />
              </MainLayout>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
