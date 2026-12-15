import React, { useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import api from "./services/api";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";

function Protected({ children }) {
  return localStorage.getItem("token") ? children : <Navigate to="/login" replace />;
}
function Layout({ children }) {
  const navigate = useNavigate();
  function logout() { localStorage.removeItem("token"); localStorage.removeItem("user"); navigate("/login"); }
  return <div className="layout">
    <aside className="sidebar">
      <h2>CarePoint HMS</h2>
      <p className="muted">ADMIN PANEL</p>
      <nav>
        <Link to="/">Dashboard</Link><Link to="/patients">Patients</Link>
        <Link to="/doctors">Doctors</Link><Link to="/appointments">Appointments</Link>
      </nav>
      <button className="logout" onClick={logout}>Logout</button>
    </aside>
    <main className="main"><header><strong>Hospital Management System</strong><span>Administrator</span></header>{children}</main>
  </div>;
}
export default function App() {
  return <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/" element={<Protected><Layout><Dashboard /></Layout></Protected>} />
    <Route path="/patients" element={<Protected><Layout><Patients /></Layout></Protected>} />
    <Route path="/doctors" element={<Protected><Layout><Doctors /></Layout></Protected>} />
    <Route path="/appointments" element={<Protected><Layout><Appointments /></Layout></Protected>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
