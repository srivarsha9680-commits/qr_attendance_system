const express = require("express");
const router = express.Router();
const Class = require("../models/class");

// Get all classes
router.get("/", async (req, res) => {
    try {
        const classes = await Class.find();
        res.json(classes);
    } catch (err) {
        res.status(500).json({ message: "Error fetching classes", error: err.message });
    }
});

// Create a new class
router.post("/", async (req, res) => {
    try {
        const { name, code, instructor } = req.body;

        const newClass = new Class({
            name,
            code,
            instructor,
            students: []
        });

        await newClass.save();
        res.json({ message: "Class created successfully", classId: newClass._id });
    } catch (err) {
        res.status(500).json({ message: "Error creating class", error: err.message });
    }
});

// Get class by ID
router.get("/:id", async (req, res) => {
    try {
        const classData = await Class.findById(req.params.id);
        if (!classData) {
            return res.status(404).json({ message: "Class not found" });
        }
        res.json(classData);
    } catch (err) {
        res.status(500).json({ message: "Error fetching class", error: err.message });
    }
});

// Delete class
router.delete("/:id", async (req, res) => {
    try {
        const result = await Class.findByIdAndDelete(req.params.id);
        if (!result) {
            return res.status(404).json({ message: "Class not found" });
        }
        res.json({ message: "Class deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting class", error: err.message });
    }
});

module.exports = router;
