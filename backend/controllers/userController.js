const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function tokenFor(user) {
    return jwt.sign({ id: user._id.toString(), email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

async function register(req, res, next) {
    try {
        const { name, email, phone, password } = req.body;
        if (!name || !email || !phone || typeof password !== "string" || password.length < 8) {
            return res.status(400).json({ success: false, message: "Name, email, phone and an 8-character password are required" });
        }
        if (!process.env.JWT_SECRET) {
            return res.status(503).json({ success: false, message: "Authentication is not configured" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (await User.exists({ email: normalizedEmail })) {
            return res.status(409).json({ success: false, message: "Email is already registered" });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const user = await User.create({ name: name.trim(), email: normalizedEmail, phone: phone.trim(), passwordHash });
        res.status(201).json({ success: true, data: { token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email, phone: user.phone } } });
    } catch (error) {
        next(error);
    }
}

async function login(req, res, next) {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: String(email || "").trim().toLowerCase() });
        if (!user || !(await bcrypt.compare(String(password || ""), user.passwordHash))) {
            return res.status(401).json({ success: false, message: "Invalid email or password" });
        }
        res.json({ success: true, data: { token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email, phone: user.phone } } });
    } catch (error) {
        next(error);
    }
}

async function profile(req, res, next) {
    try {
        const user = await User.findById(req.user.id).select("name email phone createdAt").lean();
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        res.json({ success: true, data: user });
    } catch (error) {
        next(error);
    }
}

module.exports = { register, login, profile };
