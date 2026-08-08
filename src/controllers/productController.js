const Product = require("../models/productModel");
const Vendor = require("../models/vendorModel");


// ==========================================
// ADD PRODUCT
// ==========================================
const addProduct = async (req, res) => {
    try {

        const userId = req.user.id;

        const {
            name,
            description,
            category,
            price,
            stock
        } = req.body;


        // Check required fields
        if (
            !name ||
            !category ||
            price === undefined ||
            stock === undefined
        ) {
            return res.status(400).json({
                message: "Name, category, price and stock are required"
            });
        }


        // Find vendor using logged-in user
        const vendor = await Vendor.getVendorByUserId(userId);

        if (!vendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }


        // Only approved vendors can add products
        if (vendor.status !== "approved") {
            return res.status(403).json({
                message: "Vendor shop is not approved"
            });
        }


        // Validate price
        if (price < 0) {
            return res.status(400).json({
                message: "Price cannot be negative"
            });
        }


        // Validate stock
        if (stock < 0) {
            return res.status(400).json({
                message: "Stock cannot be negative"
            });
        }


        const product = await Product.createProduct({
            vendor_id: vendor.id,
            name,
            description,
            category,
            price,
            stock
        });


        return res.status(201).json({
            message: "Product added successfully",
            product
        });

    } catch (error) {

        console.error("Add Product Error:", error);

        return res.status(500).json({
            message: "Failed to add product"
        });
    }
};



// ==========================================
// GET VENDOR PRODUCTS
// ==========================================
const getProducts = async (req, res) => {
    try {

        const userId = req.user.id;


        // Find logged-in vendor
        const vendor = await Vendor.getVendorByUserId(userId);

        if (!vendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }


        const products = await Product.getProductsByVendor(vendor.id);


        return res.status(200).json({
            message: "Products fetched successfully",
            products
        });

    } catch (error) {

        console.error("Get Products Error:", error);

        return res.status(500).json({
            message: "Failed to fetch products"
        });
    }
};



// ==========================================
// UPDATE PRODUCT
// ==========================================
const editProduct = async (req, res) => {
    try {

        const userId = req.user.id;

        const { id } = req.params;

        const {
            name,
            description,
            category,
            price,
            stock,
            isAvailable
        } = req.body;


        // Find vendor
        const vendor = await Vendor.getVendorByUserId(userId);

        if (!vendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }


        // Check product belongs to this vendor
        const existingProduct = await Product.getProductById(
            id,
            vendor.id
        );

        if (!existingProduct) {
            return res.status(404).json({
                message: "Product not found or does not belong to this vendor"
            });
        }


        // Validate price
        if (price !== undefined && price < 0) {
            return res.status(400).json({
                message: "Price cannot be negative"
            });
        }


        // Validate stock
        if (stock !== undefined && stock < 0) {
            return res.status(400).json({
                message: "Stock cannot be negative"
            });
        }


        const updatedProduct = await Product.updateProduct(
            id,
            vendor.id,
            name,
            description,
            category,
            price,
            stock,
            isAvailable
        );


        return res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {

        console.error("Update Product Error:", error);

        return res.status(500).json({
            message: "Failed to update product"
        });
    }
};



// ==========================================
// DELETE PRODUCT
// ==========================================
const removeProduct = async (req, res) => {
    try {

        const userId = req.user.id;

        const { id } = req.params;


        // Find vendor
        const vendor = await Vendor.getVendorByUserId(userId);

        if (!vendor) {
            return res.status(404).json({
                message: "Vendor shop not found"
            });
        }


        // Delete only if product belongs to vendor
        const deletedProduct = await Product.deleteProduct(
            id,
            vendor.id
        );


        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found or does not belong to this vendor"
            });
        }


        return res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct
        });

    } catch (error) {

        console.error("Delete Product Error:", error);

        return res.status(500).json({
            message: "Failed to delete product"
        });
    }
};



module.exports = {
    addProduct,
    getProducts,
    editProduct,
    removeProduct
};