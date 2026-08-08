const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    registerVendor,
    getVendorProfile,
    updateVendorProfile,
    approveVendorShop
} = require("../controllers/vendorController");


// =====================================
// VENDOR REGISTRATION
// =====================================

router.post(
    "/register",
    verifyToken,
    authorizeRoles("vendor"),
    registerVendor
);


// =====================================
// GET VENDOR PROFILE
// =====================================

router.get(
    "/profile",
    verifyToken,
    authorizeRoles("vendor"),
    getVendorProfile
);


// =====================================
// UPDATE VENDOR PROFILE
// =====================================

router.put(
    "/profile",
    verifyToken,
    authorizeRoles("vendor"),
    updateVendorProfile
);


// =====================================
// ADMIN APPROVE VENDOR
// =====================================

router.put(
    "/approve/:id",
    verifyToken,
    authorizeRoles("admin"),
    approveVendorShop
);


module.exports = router;