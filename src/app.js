const express = require("express");
const cors = require("cors");

// Database Connection
require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("🚀 Delivery Partner Backend API is Running");
});

// Auth Routes
app.use("/api/auth", authRoutes);

module.exports = app;