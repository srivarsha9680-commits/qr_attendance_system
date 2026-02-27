const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
    mongooseConnected: mongoose.connection.readyState === 1,
    timestamp: new Date()
  });
});

mongoose.connect("mongodb+srv://srivarsha9680_db_user:78RuAHp7oQ0Yvxtx@cluster0.lucwa7g.mongodb.net/qr_attendance", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log("✅ MongoDB Atlas Connected");
  })
  .catch(err => {
    console.error("❌ MongoDB Connection Error:", err.message);
    console.log("⚠️  Server will still run, but database operations will fail");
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
