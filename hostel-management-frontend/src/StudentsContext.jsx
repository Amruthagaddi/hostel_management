import React, { createContext, useState, useEffect } from 'react'
import axios from 'axios'

export const StudentsContext = createContext()

const mockStudents = [
  { _id: 's1', name: 'Aisha Khan', reg_no: 'REG1001', department: 'CSE', room_no: 'A101' },
  { _id: 's2', name: 'Rahul Sharma', reg_no: 'REG1002', department: 'ECE', room_no: 'B202' },
  { _id: 's3', name: 'Meera Nair', reg_no: 'REG1003', department: 'ME', room_no: 'C303' },
]

export function StudentsProvider({ children }) {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    async function load() {
      try {
        const res = await axios.get('http://localhost:5001/api/students')
        if (mounted && Array.isArray(res.data)) {
          setStudents(res.data)
        }
      } catch (err) {
        // fallback to mock data when backend isn't available
        if (mounted) setStudents(mockStudents)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const addStudent = async (student) => {
    // try to POST to backend but always update UI optimistically
    const newStudent = { ...student, _id: `s${Date.now()}`, reg_no: student.reg_no || `REG${Math.floor(1000 + Math.random() * 9000)}` }
    setStudents((prev) => [newStudent, ...prev])
    try {
      await axios.post('http://localhost:5001/api/students', student)
    } catch (err) {
      // ignore - we already updated UI; consider showing a notification in future
      console.log('Failed to persist student to backend:', err.message || err)
    }
  }

  const value = { students, addStudent, loading }
  return <StudentsContext.Provider value={value}>{children}</StudentsContext.Provider>
}

export default StudentsProvider
