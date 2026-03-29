const express = require("express");
const cors = require("cors");
const db = require("./db"); // In-memory database

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Add demo user on startup
db.createUser({
  name: "Mr. John Teacher",
  email: "teacher@example.com",
  password: "password123",
  role: "teacher"
});

console.log("✅ In-Memory Database Initialized");
console.log("✅ Demo User Created (teacher@example.com)");

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
    database: "In-Memory (Local)",
    timestamp: new Date()
  });
});

// Load routes
console.log("📌 Loading routes...");
app.use("/auth", require("./routes/auth"));
app.use("/attendance", require("./routes/attendance"));
app.use("/class", require("./routes/class"));
app.use("/student", require("./routes/student"));
console.log("✅ Routes loaded successfully");

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found", path: req.url, method: req.method });
});

app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000")
);
