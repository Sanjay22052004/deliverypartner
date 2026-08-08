const pool = require("../config/db");

// ==========================================
// CREATE PRODUCT
// ==========================================
const createProduct = async ({
    vendor_id,
    name,
    description,
    category,
    price,
    stock
}) => {

    const query = `
        INSERT INTO products
        (
            vendor_id,
            name,
            description,
            category,
            price,
            stock,
            is_available
        )
        VALUES ($1, $2, $3, $4, $5, $6, true)
        RETURNING *;
    `;

    const values = [
        vendor_id,
        name,
        description,
        category,
        price,
        stock
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};


// ==========================================
// GET ALL PRODUCTS OF A VENDOR
// ==========================================
const getProductsByVendor = async (vendor_id) => {

    const query = `
        SELECT *
        FROM products
        WHERE vendor_id = $1
        ORDER BY id;
    `;

    const result = await pool.query(query, [vendor_id]);

    return result.rows;
};


// ==========================================
// GET PRODUCT BY ID
// ==========================================
const getProductById = async (product_id, vendor_id) => {

    const query = `
        SELECT *
        FROM products
        WHERE id = $1
        AND vendor_id = $2;
    `;

    const result = await pool.query(query, [
        product_id,
        vendor_id
    ]);

    return result.rows[0];
};


// ==========================================
// UPDATE PRODUCT
// ==========================================
const updateProduct = async (
    product_id,
    vendor_id,
    name,
    description,
    category,
    price,
    stock,
    is_available
) => {

    const query = `
        UPDATE products
        SET
            name = $1,
            description = $2,
            category = $3,
            price = $4,
            stock = $5,
            is_available = $6
        WHERE id = $7
        AND vendor_id = $8
        RETURNING *;
    `;

    const values = [
        name,
        description,
        category,
        price,
        stock,
        is_available,
        product_id,
        vendor_id
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};


// ==========================================
// DELETE PRODUCT
// ==========================================
const deleteProduct = async (product_id, vendor_id) => {

    const query = `
        DELETE FROM products
        WHERE id = $1
        AND vendor_id = $2
        RETURNING *;
    `;

    const result = await pool.query(query, [
        product_id,
        vendor_id
    ]);

    return result.rows[0];
};


module.exports = {
    createProduct,
    getProductsByVendor,
    getProductById,
    updateProduct,
    deleteProduct
};