const express = require("express");
const router = express.Router();
const Student = require("../models/student");

// Get all students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find().populate("classId");
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Error fetching students", error: err.message });
    }
});

// Get students by class
router.get("/class/:classId", async (req, res) => {
    try {
        const students = await Student.find({ classId: req.params.classId });
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Error fetching students", error: err.message });
    }
});

// Add student to class
router.post("/", async (req, res) => {
    try {
        const { studentId, name, email, classId, rollNumber } = req.body;

        const existingStudent = await Student.findOne({ studentId });
        if (existingStudent) {
            return res.status(400).json({ message: "Student ID already exists" });
        }

        const student = new Student({
            studentId,
            name,
            email,
            classId,
            rollNumber
        });

        await student.save();
        res.json({ message: "Student added successfully", student });
    } catch (err) {
        res.status(500).json({ message: "Error adding student", error: err.message });
    }
});

// Update student
router.put("/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ message: "Student updated", student });
    } catch (err) {
        res.status(500).json({ message: "Error updating student", error: err.message });
    }
});

// Delete student
router.delete("/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting student", error: err.message });
    }
});

module.exports = router;
