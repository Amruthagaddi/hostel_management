const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

// 🟢 Get all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.findAll(); // Sequelize method
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🟡 Add a new student
router.post("/", async (req, res) => {
  try {
    const { name, regNo, department, roomNo } = req.body;

    const student = await Student.create({
      name,
      regNo,
      department,
      roomNo,
    });

    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 🔴 Delete student
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Student.destroy({
      where: { id: req.params.id },
    });

    if (deleted) {
      res.json({ message: "Student deleted" });
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
