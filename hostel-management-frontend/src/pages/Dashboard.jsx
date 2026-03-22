import React, { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    occupiedRooms: 0,
    vacantRooms: 0,
    pendingRequests: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const students = await API.getStudents();
        const totalStudents = students.length;

        // Count rooms
        const roomNumbers = students.map((s) => s.roomNo);
        const uniqueRooms = [...new Set(roomNumbers)]; // occupied rooms
        const occupiedRooms = uniqueRooms.length;

        // Let's assume your hostel has 150 rooms in total
        const totalRooms = 150;
        const vacantRooms = totalRooms - occupiedRooms;

        // Pending requests, for now 0 (can fetch from API later)
        const pendingRequests = 0;

        setStats({ totalStudents, occupiedRooms, vacantRooms, pendingRequests });
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    };

    fetchStats();
  }, []);

  const statItems = [
    { id: 1, title: "Total Students", value: stats.totalStudents },
    { id: 2, title: "Occupied Rooms", value: stats.occupiedRooms },
    { id: 3, title: "Vacant Rooms", value: stats.vacantRooms },
    { id: 4, title: "Pending Requests", value: stats.pendingRequests },
  ];

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <p className="muted">Welcome back — manage students, rooms and requests quickly.</p>

      <div className="grid" style={{ marginTop: 18 }}>
        {statItems.map((s) => (
          <div key={s.id} className="card-box">
            <div className="card-title">{s.title}</div>
            <div className="card-value">{s.value}</div>
            <div style={{ marginTop: 10 }}>
              <button style={{ marginRight: 8 }}>View</button>
              <button>Manage</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
