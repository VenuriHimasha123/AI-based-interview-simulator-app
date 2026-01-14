import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SelectInterview from "./pages/SelectInterview";
import HRInterview from "./pages/HRInterview";
import TechnicalInterview from "./pages/TechnicalInterview";
import BehavioralInterview from "./pages/BehavioralInterview";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/select" element={<SelectInterview />} />
        <Route path="/hr" element={<HRInterview />} />
        <Route path="/technical" element={<TechnicalInterview />} />
        <Route path="/behavioral" element={<BehavioralInterview />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
