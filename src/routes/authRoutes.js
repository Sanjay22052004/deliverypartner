const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    signup,
    login,
    profile,
    forgotPassword,
    resetPassword,
    logout
} = require("../controllers/authController");


// ==========================
// PUBLIC ROUTES
// ==========================

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

// Forgot Password
router.post("/forgot-password", forgotPassword);

// Reset Password
router.post("/reset-password", resetPassword);


// ==========================
// PROTECTED ROUTES
// ==========================

// Logout
router.post("/logout", verifyToken, logout);

// Profile
router.get("/profile", verifyToken, profile);


// ==========================
// CUSTOMER
// ==========================
router.get(
    "/customer",
    verifyToken,
    authorizeRoles("customer"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Customer"
        });
    }
);


// ==========================
// VENDOR
// ==========================
router.get(
    "/vendor",
    verifyToken,
    authorizeRoles("vendor"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Vendor"
        });
    }
);


// ==========================
// DELIVERY
// ==========================
router.get(
    "/delivery",
    verifyToken,
    authorizeRoles("delivery"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Delivery Partner"
        });
    }
);


// ==========================
// ADMIN
// ==========================
router.get(
    "/admin",
    verifyToken,
    authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin"
        });
    }
);

module.exports = router;