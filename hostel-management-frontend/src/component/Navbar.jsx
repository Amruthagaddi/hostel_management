import React from 'react'
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">
          <div className="logo-circle">HM</div>
          <span className="brand-text">Hostel Manager</span>
        </div>
        <nav className="nav-links">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>
          <NavLink to="/add-student" className={({ isActive }) => isActive ? 'active' : ''}>Add Student</NavLink>
          <NavLink to="/students" className={({ isActive }) => isActive ? 'active' : ''}>Students</NavLink>
        </nav>
      </div>
    </header>
  );
}
