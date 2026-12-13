import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeForm from "./pages/EmployeeForm";
import Tasks from "./pages/Tasks";
import "./App.css";

function Workspace({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main-area">
        <Navbar onMenu={() => setMenuOpen(true)} onLogout={onLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/add-employee" element={<EmployeeForm />} />
            <Route path="/employees/:id/edit" element={<EmployeeForm />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem("emsLoggedIn") === "yes");
  function login() { localStorage.setItem("emsLoggedIn", "yes"); setLoggedIn(true); }
  function logout() { localStorage.removeItem("emsLoggedIn"); setLoggedIn(false); }
  return <BrowserRouter>{loggedIn ? <Workspace onLogout={logout} /> : <Login onLogin={login} />}</BrowserRouter>;
}

export default App;
