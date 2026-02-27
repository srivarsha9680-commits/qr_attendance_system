const express = require("express");
const router = express.Router();
const Attendance = require("../models/attendance");
const Student = require("../models/student");

// Save attendance (bulk)
router.post("/save", async (req, res) => {
  try {
    const { userId, attendance, date } = req.body;

    if (!attendance || Object.keys(attendance).length === 0) {
      return res.status(400).json({ message: "No attendance data provided" });
    }

    const results = [];
    for (const [studentId, status] of Object.entries(attendance)) {
      try {
        const attendanceRecord = new Attendance({
          studentId,
          status,
          date: new Date(date)
        });
        await attendanceRecord.save();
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
router.post("/mark", async (req, res) => {
  try {
    const { studentId, classId, status } = req.body;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Check if already marked today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingAttendance = await Attendance.findOne({
      studentId,
      classId,
      date: { $gte: today }
    });

    if (existingAttendance) {
      return res.status(400).json({ message: "Attendance already marked for today" });
    }

    const attendance = new Attendance({
      studentId,
      classId,
      status: status || "Present"
    });

    await attendance.save();
    res.json({ message: "Attendance marked successfully", student: student.name, status: attendance.status });
  } catch (err) {
    res.status(500).json({ message: "Error marking attendance", error: err.message });
  }
});

// Get attendance by class and date
router.get("/class/:classId", async (req, res) => {
  try {
    const { date } = req.query;

    let query = { classId: req.params.classId };

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      query.date = { $gte: startDate, $lte: endDate };
    }

    const attendance = await Attendance.find(query).populate("studentId", "name studentId");
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance", error: err.message });
  }
});

// Get student attendance history
router.get("/student/:studentId", async (req, res) => {
  try {
    const attendance = await Attendance.find({ studentId: req.params.studentId })
      .populate("classId", "name code")
      .sort({ date: -1 });
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance", error: err.message });
  }
});

module.exports = router;

