import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loginpage from "./Pages/Loginpage"; // for login page
import Registerpage from "./Pages/Registerpage"; // for register page
import Dashboard from './Pages/Dashboard';
import ProfilePage from "./Pages/Profilepage"; // ✅ adjust path if needed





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
