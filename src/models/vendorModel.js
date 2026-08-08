const pool = require("../config/db");


// Register a new vendor shop
const createVendor = async ({
    user_id,
    shop_name,
    address,
    latitude,
    longitude,
    service_radius,
    open_time,
    close_time
}) => {

    const query = `
        INSERT INTO vendors
        (
            user_id,
            shop_name,
            address,
            latitude,
            longitude,
            service_radius,
            open_time,
            close_time,
            status
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending')
        RETURNING *;
    `;

    const values = [
        user_id,
        shop_name,
        address,
        latitude,
        longitude,
        service_radius,
        open_time,
        close_time
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};


// Find vendor using user ID
const getVendorByUserId = async (userId) => {

    const query = `
        SELECT *
        FROM vendors
        WHERE user_id = $1;
    `;

    const result = await pool.query(query, [userId]);

    return result.rows[0];
};


// Find vendor using vendor ID
const getVendorById = async (vendorId) => {

    const query = `
        SELECT *
        FROM vendors
        WHERE id = $1;
    `;

    const result = await pool.query(query, [vendorId]);

    return result.rows[0];
};


// Update vendor shop
const updateVendor = async (
    userId,
    shop_name,
    address,
    latitude,
    longitude,
    service_radius,
    open_time,
    close_time
) => {

    const query = `
        UPDATE vendors
        SET
            shop_name = $1,
            address = $2,
            latitude = $3,
            longitude = $4,
            service_radius = $5,
            open_time = $6,
            close_time = $7
        WHERE user_id = $8
        RETURNING *;
    `;

    const values = [
        shop_name,
        address,
        latitude,
        longitude,
        service_radius,
        open_time,
        close_time,
        userId
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};


// Approve vendor
const approveVendor = async (vendorId) => {

    const query = `
        UPDATE vendors
        SET status = 'approved'
        WHERE id = $1
        RETURNING *;
    `;

    const result = await pool.query(query, [vendorId]);

    return result.rows[0];
};


module.exports = {
    createVendor,
    getVendorByUserId,
    getVendorById,
    updateVendor,
    approveVendor
};