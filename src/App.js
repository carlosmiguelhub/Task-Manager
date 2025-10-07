import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginpage from "./Pages/Loginpage";
import Registerpage from "./Pages/Registerpage";
import Dashboard from './Pages/Dashboard';
import ProfilePage from "./Pages/Profilepage";

function App() {
  return (
    <div className="App">
        <Router >
        <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path="/Profilepage" element={<ProfilePage />} />
        </Routes>
        </Router>
    </div>
  );
}

export default App;
