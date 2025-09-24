import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';//styles
import 'bootstrap/dist/js/bootstrap.bundle.min.js';// interactivity
import  '@fortawesome/fontawesome-free/css/all.min.css'// icons
import LandingPage from './components/pages/LandingPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/pages/Login';
import UserDashboard from './components/pages/UsersDashboard';
import axios from 'axios';
 



function App() {
  return (
   <BrowserRouter>
     <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/userdashboard" element={<UserDashboard />} />
     </Routes>
    </BrowserRouter>
  );
}

export default App;

