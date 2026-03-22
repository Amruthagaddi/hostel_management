import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddStudent from './pages/AddStudent'
import StudentsList from './pages/StudentsList'
import Navbar from './component/Navbar'
import { StudentsProvider } from './StudentsContext'

function App() {
  return (
    <Router>
      <StudentsProvider>
        <Navbar />
        <div className="app-main">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add-student" element={<AddStudent />} />
            <Route path="/students" element={<StudentsList />} />
          </Routes>
        </div>
      </StudentsProvider>
    </Router>
  )
}

export default App
