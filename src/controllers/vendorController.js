const Vendor = require("../models/vendorModel");

// ==========================================
// REGISTER VENDOR SHOP
// ==========================================
const registerVendor = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            shopName,
            address,
            latitude,
            longitude,
            serviceRadius,
            openTime,
            closeTime
        } = req.body;

        if (
            !shopName ||
            !address ||
            latitude === undefined ||
            longitude === undefined ||
            serviceRadius === undefined ||
            !openTime ||
            !closeTime
        ) {
            return res.status(400).json({
                message: "All vendor details are required"
            });
        }

        if (serviceRadius < 3 || serviceRadius > 5) {
            return res.status(400).json({
                message: "Service radius must be between 3 and 5 km"
            });
        }

        const existingVendor = await Vendor.getVendorByUserId(userId);

        if (existingVendor) {
            return res.status(409).json({
                message: "Vendor shop already exists"
            });
        }

        const vendor = await Vendor.createVendor(
            userId,
            shopName,
            address,
            latitude,
            longitude,
            serviceRadius,
            openTime,
            closeTime
        );

        return res.status(201).json({
            message: "Vendor shop registered successfully",
            vendor
        });

    } catch (error) {
        console.error("Vendor registration error:", error);

        return res.status(500).json({
            message: "Vendor registration failed"
        });
    }
};


// ==========================================
// GET VENDOR PROFILE
// ==========================================
const getVendorProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const vendor = await Vendor.getVendorByUserId(userId);

        if (!vendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }

        return res.status(200).json({
            message: "Vendor profile fetched successfully",
            vendor
        });

    } catch (error) {
        console.error("Get vendor profile error:", error);

        return res.status(500).json({
            message: "Failed to fetch vendor profile"
        });
    }
};


// ==========================================
// UPDATE VENDOR PROFILE
// ==========================================
const updateVendorProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const {
            shopName,
            address,
            latitude,
            longitude,
            serviceRadius,
            openTime,
            closeTime
        } = req.body;

        const existingVendor = await Vendor.getVendorByUserId(userId);

        if (!existingVendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }

        if (
            serviceRadius !== undefined &&
            (serviceRadius < 3 || serviceRadius > 5)
        ) {
            return res.status(400).json({
                message: "Service radius must be between 3 and 5 km"
            });
        }

        const updatedVendor = await Vendor.updateVendor(
            userId,
            shopName,
            address,
            latitude,
            longitude,
            serviceRadius,
            openTime,
            closeTime
        );

        return res.status(200).json({
            message: "Vendor profile updated successfully",
            vendor: updatedVendor
        });

    } catch (error) {
        console.error("Update vendor profile error:", error);

        return res.status(500).json({
            message: "Vendor profile update failed"
        });
    }
};


// ==========================================
// ADMIN APPROVE VENDOR
// ==========================================
const approveVendorShop = async (req, res) => {
    try {
        const { id } = req.params;

        const vendor = await Vendor.getVendorById(id);

        if (!vendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }

        if (vendor.status === "approved") {
            return res.status(400).json({
                message: "Vendor shop is already approved"
            });
        }

        const approvedVendor = await Vendor.approveVendor(id);

        return res.status(200).json({
            message: "Vendor shop approved successfully",
            vendor: approvedVendor
        });

    } catch (error) {
        console.error("Approve vendor error:", error);

        return res.status(500).json({
            message: "Vendor approval failed"
        });
    }
};


// ==========================================
// EXPORT
// ==========================================
module.exports = {
    registerVendor,
    getVendorProfile,
    updateVendorProfile,
    approveVendorShop
};