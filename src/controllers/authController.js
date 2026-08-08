const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    createUser,
    findUserByEmail,
    getUserByEmail,
    updatePassword
} = require("../models/userModel");


// ======================
// SIGNUP
// ======================
const signup = async (req, res) => {
    try {

        const { name, email, phone, password, role } = req.body;

        if (!name || !email || !phone || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await createUser({
            name,
            email,
            phone,
            password: hashedPassword,
            role
        });

        return res.status(201).json({
            message: "User registered successfully",
            user
        });

    } catch (error) {

        console.error("Signup Error:", error);

        return res.status(500).json({
            message: "Registration failed"
        });

    }
};


// ======================
// LOGIN
// ======================
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {

        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Login failed"
        });

    }

};


// ======================
// PROFILE
// ======================
const profile = async (req, res) => {

    try {

        return res.status(200).json({
            message: "Profile fetched successfully",
            user: req.user
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Failed to fetch profile"
        });

    }

};


// ======================
// FORGOT PASSWORD
// ======================
const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User verified. You can now reset your password."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Forgot password failed"
        });

    }

};


// ======================
// RESET PASSWORD
// ======================
const resetPassword = async (req, res) => {

    try {

        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({
                message: "Email and new password are required"
            });
        }

        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await updatePassword(email, hashedPassword);

        return res.status(200).json({
            message: "Password reset successful"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Password reset failed"
        });

    }

};


// ======================
// LOGOUT
// ======================
const logout = async (req, res) => {

    return res.status(200).json({
        message: "Logged out successfully"
    });

};


module.exports = {
    signup,
    login,
    profile,
    forgotPassword,
    resetPassword,
    logout
};