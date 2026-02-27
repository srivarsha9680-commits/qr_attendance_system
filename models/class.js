const mongoose = require("mongoose");

const ClassSchema = new mongoose.Schema({
    name: String,
    code: { type: String, unique: true },
    instructor: String,
    students: [String],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Class", ClassSchema);
