const pool = require("../config/db");

// Check if a user already exists by email
const findUserByEmail = async (email) => {
    const query = `
        SELECT *
        FROM users
        WHERE email = $1;
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

const getUserByEmail = async (email) => {
    const query = `
        SELECT *
        FROM users
        WHERE email = $1;
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

const updatePassword = async (email, password) => {

    const query = `
        UPDATE users
        SET password = $1
        WHERE email = $2
        RETURNING id, name, email;
    `;

    const result = await pool.query(query, [password, email]);

    return result.rows[0];
};

// Create a new user
const createUser = async (user) => {
    const { name, email, phone, password, role } = user;

    const query = `
        INSERT INTO users (name, email, phone, password, role)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, name, email, phone, role, created_at;
    `;

    const values = [name, email, phone, password, role];

    const result = await pool.query(query, values);

    return result.rows[0];
};

module.exports = {
    findUserByEmail,
    getUserByEmail,
    createUser,
    updatePassword
};