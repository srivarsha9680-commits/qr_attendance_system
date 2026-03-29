const express = require("express");
const router = express.Router();
const db = require("../db");

// Save attendance (bulk)
router.post("/save", (req, res) => {
  try {
    const { userId, attendance, date } = req.body;

    if (!attendance || Object.keys(attendance).length === 0) {
      return res.status(400).json({ message: "No attendance data provided" });
    }

    const results = [];
    for (const [studentId, status] of Object.entries(attendance)) {
      try {
        const record = db.createAttendance({
          studentId,
          status,
          date: new Date(date)
        });
        results.push({ studentId, status, success: true });
      } catch (error) {
        results.push({ studentId, status, success: false, error: error.message });
      }
    }

    res.json({ message: "Attendance saved", results });
  } catch (err) {
    console.error("Save attendance error:", err);
    res.status(500).json({ message: "Error saving attendance: " + err.message });
  }
});

// Mark attendance by student ID
router.post("/mark", (req, res) => {
  try {
    const { studentId, className, status } = req.body;

    const student = db.findStudentByStudentId(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Check if already marked today
    const existingAttendance = db.findAttendanceByStudentAndDate(studentId, new Date());
    if (existingAttendance) {
      return res.status(400).json({ message: "Attendance already marked for today" });
    }

    const attendance = db.createAttendance({
      studentId,
      className,
      date: new Date(),
      status: status || "Present"
    });

    console.log("✅ Attendance marked:", student.name);
    res.json({ message: "Attendance marked successfully", student: student.name, status: attendance.status });
  } catch (err) {
    res.status(500).json({ message: "Error marking attendance", error: err.message });
  }
});

// Get attendance by class and date
router.get("/class/:className", (req, res) => {
  try {
    const { date } = req.query;

    let records = db.findAllAttendance();
    records = records.filter(r => r.className === req.params.className);

    if (date) {
      const dateStr = new Date(date).toDateString();
      records = records.filter(r => new Date(r.date).toDateString() === dateStr);
    }

    // Populate student info
    records = records.map(r => {
      const student = db.findStudentByStudentId(r.studentId);
      return {
        ...r,
        studentName: student ? student.name : "Unknown",
        rollNumber: student ? student.rollNumber : ""
      };
    });

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance", error: err.message });
  }
});

// Get today's attendance
router.get("/today", (req, res) => {
  try {
    const today = new Date().toDateString();
    const records = db.findAllAttendance()
      .filter(r => new Date(r.date).toDateString() === today)
      .map(r => {
        const student = db.findStudentByStudentId(r.studentId);
        return {
          ...r,
          studentName: student ? student.name : "Unknown",
          rollNumber: student ? student.rollNumber : ""
        };
      });

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance", error: err.message });
  }
});

// Get student attendance history
router.get("/student/:studentId", (req, res) => {
  try {
    const records = db.findAllAttendance()
      .filter(r => r.studentId === req.params.studentId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance", error: err.message });
  }
});

module.exports = router;

