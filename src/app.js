const express = require("express");
const cors = require("cors");

// Database
require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Home route
app.get("/", (req, res) => {
    res.send("🚀 Delivery Partner Backend API is Running");
});


// Authentication
app.use("/api/auth", authRoutes);


// Vendor
app.use("/api/vendor", vendorRoutes);


// Products
app.use("/api/products", productRoutes);


module.exports = app;