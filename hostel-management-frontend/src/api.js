// src/api.js
const BASE_URL = "http://localhost:5001/api"; // your backend URL

const API = {
  getStudents: async () => {
    const res = await fetch(`${BASE_URL}/students`);
    return res.json();
  },
  addStudent: async (student) => {
    const res = await fetch(`${BASE_URL}/students`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(student),
    });
    return res.json();
  },
};

export default API;
