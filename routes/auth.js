const express = require("express");
const router = express.Router();
const db = require("../db");

// Signup
router.post("/signup", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Validate input
        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required" });
        }

        const existingUser = db.findUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const user = db.createUser({
            name,
            email,
            password, // In production, hash the password!
            role: role || "teacher"
        });

        console.log("✅ User created:", user.email);
        res.status(201).json({ message: "Account created successfully", userId: user._id });
    } catch (err) {
        console.error("Signup error:", err);
        res.status(500).json({ message: "Error creating account: " + err.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = db.findUserByEmail(email);
        if (!user || user.password !== password) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        console.log("✅ User logged in:", user.email);
        res.json({ message: "Login successful", userId: user._id, role: user.role });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Error during login: " + err.message });
    }
});

// Forgot Password (send reset link - simplified)
router.post("/forgot-password", async (req, res) => {
    try {
        const { email } = req.body;

        const user = db.findUserByEmail(email);
        if (!user) {
            return res.status(404).json({ message: "Email not found" });
        }

        // In production, send email with reset token
        res.json({ message: "Password reset link sent to email" });
    } catch (err) {
        res.status(500).json({ message: "Error processing request", error: err.message });
    }
});

// Reset Password
router.post("/reset-password", async (req, res) => {
    try {
        const { email, token, newPassword, password } = req.body;

        // In production, verify the token is valid and matches the email
        // For now, we'll just update the password if email is provided
        if (!email && !token) {
            return res.status(400).json({ message: "Email or token is required" });
        }

        const user = db.findUserByEmail(email);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Update password
        user.password = newPassword || password;

        res.json({ message: "Password reset successfully" });
    } catch (err) {
        console.error("Reset password error:", err);
        res.status(500).json({ message: "Error resetting password: " + err.message });
    }
});

module.exports = router;
