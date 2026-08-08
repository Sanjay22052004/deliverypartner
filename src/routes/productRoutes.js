const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    addProduct,
    getProducts,
    editProduct,
    removeProduct
} = require("../controllers/productController");


// =====================================
// ADD PRODUCT
// =====================================

router.post(
    "/",
    verifyToken,
    authorizeRoles("vendor"),
    addProduct
);


// =====================================
// GET VENDOR PRODUCTS
// =====================================

router.get(
    "/",
    verifyToken,
    authorizeRoles("vendor"),
    getProducts
);


// =====================================
// UPDATE PRODUCT
// =====================================

router.put(
    "/:id",
    verifyToken,
    authorizeRoles("vendor"),
    editProduct
);


// =====================================
// DELETE PRODUCT
// =====================================

router.delete(
    "/:id",
    verifyToken,
    authorizeRoles("vendor"),
    removeProduct
);


module.exports = router;