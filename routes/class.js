const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all classes
router.get("/", (req, res) => {
    try {
        const classes = db.findAllClasses();
        res.json(classes);
    } catch (err) {
        res.status(500).json({ message: "Error fetching classes", error: err.message });
    }
});

// Create a new class
router.post("/", (req, res) => {
    try {
        const { name, code, instructor } = req.body;

        const newClass = db.createClass({
            name,
            code,
            instructor,
            students: [],
            createdAt: new Date()
        });

        console.log("✅ Class created:", newClass.name);
        res.json({ message: "Class created successfully", classId: newClass._id });
    } catch (err) {
        res.status(500).json({ message: "Error creating class", error: err.message });
    }
});

// Get class by ID
router.get("/:id", (req, res) => {
    try {
        const classData = db.findClassById(parseInt(req.params.id));
        if (!classData) {
            return res.status(404).json({ message: "Class not found" });
        }
        res.json(classData);
    } catch (err) {
        res.status(500).json({ message: "Error fetching class", error: err.message });
    }
});

// Update class
router.put("/:id", (req, res) => {
    try {
        const classData = db.findClassById(parseInt(req.params.id));
        if (!classData) {
            return res.status(404).json({ message: "Class not found" });
        }
        Object.assign(classData, req.body);
        console.log("✅ Class updated:", classData.name);
        res.json({ message: "Class updated", classData });
    } catch (err) {
        res.status(500).json({ message: "Error updating class", error: err.message });
    }
});

// Delete class
router.delete("/:id", (req, res) => {
    try {
        const deleted = db.deleteClass(parseInt(req.params.id));
        if (!deleted) {
            return res.status(404).json({ message: "Class not found" });
        }
        res.json({ message: "Class deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting class", error: err.message });
    }
});

module.exports = router;
