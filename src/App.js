import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginpage from "./Pages/Loginpage";
import Registerpage from "./Pages/Registerpage";
import TaskPage from './Pages/Taskpage'; // Renamed for clarity
import ProfilePage from "./Pages/Profilepage";
import AnalyticsPage from "./Pages/AnalyticsPage";
import Dashboard from "./Pages/Dashboard";

function App() {
  return (
    <div className="App">
        <Router >
        <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />
        <Route path='/tasks' element={<TaskPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        </Routes>
        </Router>
    </div>
  );
}

export default App;
