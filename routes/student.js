const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all students
router.get("/", (req, res) => {
    try {
        const students = db.findAllStudents();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Error fetching students", error: err.message });
    }
});

// Get students by class
router.get("/class/:className", (req, res) => {
    try {
        const students = db.findAllStudents().filter(s => s.class === req.params.className);
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Error fetching students", error: err.message });
    }
});

// Add student to class
router.post("/", (req, res) => {
    try {
        const { studentId, name, email, class: className, rollNumber } = req.body;

        const existingStudent = db.findStudentByStudentId(studentId);
        if (existingStudent) {
            return res.status(400).json({ message: "Student ID already exists" });
        }

        const student = db.createStudent({
            studentId,
            name,
            email,
            class: className,
            rollNumber,
            createdAt: new Date()
        });

        console.log("✅ Student added:", student.name);
        res.json({ message: "Student added successfully", student });
    } catch (err) {
        res.status(500).json({ message: "Error adding student", error: err.message });
    }
});

// Update student
router.put("/:id", (req, res) => {
    try {
        const student = db.findStudentById(parseInt(req.params.id));
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        Object.assign(student, req.body);
        res.json({ message: "Student updated", student });
    } catch (err) {
        res.status(500).json({ message: "Error updating student", error: err.message });
    }
});

// Delete student
router.delete("/:id", (req, res) => {
    try {
        const deleted = db.deleteStudent(parseInt(req.params.id));
        if (!deleted) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting student", error: err.message });
    }
});

module.exports = router;
