import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginpage from "./Pages/Loginpage";
import Registerpage from "./Pages/Registerpage";
import TaskPage from './Pages/Taskpage';
import ProfilePage from "./Pages/Profilepage";
import AnalyticsPage from "./Pages/AnalyticsPage";
import Dashboard from "./Pages/Dashboard";
import MainLayout from './component/MainLayout';
import LandingPage from './Pages/LandingPage';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Loginpage />} />
          <Route path="/register" element={<Registerpage />} />
          <Route
            path="/dashboard"
            element={<MainLayout><Dashboard /></MainLayout>}
          />
          <Route
            path="/tasks"
            element={<MainLayout><TaskPage /></MainLayout>}
          />
          <Route
            path="/profile"
            element={<MainLayout><ProfilePage /></MainLayout>}
          />
          <Route
            path="/analytics"
            element={<MainLayout><AnalyticsPage /></MainLayout>}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
