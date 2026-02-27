const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
    studentId: { type: String, unique: true, required: true },
    name: String,
    email: String,
    classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
    rollNumber: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Student", StudentSchema);
