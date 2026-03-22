import { useState, useContext } from "react";
import API from "../api";
import { StudentsContext } from "../StudentsContext";
import React from "react";


export default function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    regNo: "",
    department: "",
    roomNo: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.addStudent(form);
      setMessage("Student added successfully!");
      setForm({ name: "", regNo: "", department: "", roomNo: "" });
      console.log(res.data);
    } catch (error) {
      console.error(error);
      setMessage("Error adding student");
    }
  };

  return (
    <div id="student-form">
    <div style={{ padding: "20px"}}>
      <h2 style={{paddingLeft : "125px"}}>Add Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Name"
          onChange={handleChange}
          required={true}
        />
        <br />
        <input
          type="text"
          name="regNo"
          value={form.regNo}
          placeholder="Register Number"
          onChange={handleChange}
          required={true}
        />
        <br />
        <input
          type="text"
          name="department"
          value={form.department}
          placeholder="Department"
          onChange={handleChange}
          required={true}
        />
        <br />
        <input
          type="text"
          name="roomNo"
          value={form.roomNo}
          placeholder="Room Number"
          onChange={handleChange}
          required={true}
        />
        <br />
        <button id="add-student-button" type="submit">Add Student</button>
      </form>
      <p>{message}</p>
    </div>
    </div>
  );
}