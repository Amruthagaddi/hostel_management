import React, { useEffect, useState } from "react";
import API from "../api";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // editing state
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", regNo: "", department: "", roomNo: "" });

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await API.getStudents();
        setStudents(data || []);
      } catch (err) {
        console.error("Failed to fetch students:", err);
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const startEdit = (s) => {
    setEditingId(s._id);
    setEditForm({ name: s.name || "", regNo: s.regNo || "", department: s.department || "", roomNo: s.roomNo || "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const saveEdit = async () => {
    if (!editingId) return;
    try {
      // call backend update if API exposes it
      if (API.updateStudent) {
        await API.updateStudent(editingId, editForm);
      }
      // update local state
      setStudents((prev) => prev.map((s) => (s._id === editingId ? { ...s, ...editForm } : s)));
      setEditingId(null);
    } catch (err) {
      console.error("Failed to save student:", err);
      alert("Failed to save changes. See console for details.");
    }
  };

  if (loading) return <p>Loading students...</p>;
  if (students.length === 0) return <p>No students found.</p>;

  return (
    <div className="container">
      <h2>Student List</h2>
      <table className="students-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: 8 }}>Name</th>
            <th style={{ textAlign: 'left', padding: 8 }}>Register No</th>
            <th style={{ textAlign: 'left', padding: 8 }}>Department</th>
            <th style={{ textAlign: 'left', padding: 8 }}>Room No</th>
            <th style={{ textAlign: 'left', padding: 8 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
              {editingId === s._id ? (
                <>
                  <td style={{ padding: 8 }}>
                    <input name="name" value={editForm.name} onChange={handleEditChange} />
                  </td>
                  <td style={{ padding: 8 }}>
                    <input name="regNo" value={editForm.regNo} onChange={handleEditChange} />
                  </td>
                  <td style={{ padding: 8 }}>
                    <input name="department" value={editForm.department} onChange={handleEditChange} />
                  </td>
                  <td style={{ padding: 8 }}>
                    <input name="roomNo" value={editForm.roomNo} onChange={handleEditChange} />
                  </td>
                  <td style={{ padding: 8 }}>
                    <button onClick={saveEdit} style={{ marginRight: 8 }}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td style={{ padding: 8 }}>{s.name}</td>
                  <td style={{ padding: 8 }}>{s.regNo}</td>
                  <td style={{ padding: 8 }}>{s.department}</td>
                  <td style={{ padding: 8 }}>{s.roomNo}</td>
                  <td style={{ padding: 8 }}>
                    <button onClick={() => startEdit(s)} style={{ marginRight: 8 }}>Edit</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
