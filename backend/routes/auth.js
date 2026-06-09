const express = require("express");
const jwt     = require("jsonwebtoken");
const router  = express.Router();
const User    = require("../models/User");

const JWT_SECRET  = process.env.JWT_SECRET  || "gow_secret_change_in_production";
const JWT_EXPIRES = process.env.JWT_EXPIRES || "7d";

/* ── Helper: sign a JWT for a user ── */
function signToken(user) {
    return jwt.sign(
        { id: user._id, warriorName: user.warriorName, email: user.email },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES }
    );
}

/* ── Middleware: protect routes that need a logged-in user ── */
function protect(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ success: false, message: "Not authenticated" });
    }
    try {
        const decoded = jwt.verify(header.split(" ")[1], JWT_SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
}

/* ─────────────────────────────────────────────────────────────
   SIGN UP  →  POST /api/auth/signup
   Body: { warriorName, email, password }
───────────────────────────────────────────────────────────── */
router.post("/signup", async (req, res) => {
    try {
        const { warriorName, email, password } = req.body;

        /* Check for duplicates before Mongoose unique error */
        const existing = await User.findOne({ $or: [{ email }, { warriorName }] });
        if (existing) {
            const field = existing.email === email.toLowerCase() ? "email" : "warrior name";
            return res.status(400).json({ success: false, message: `This ${field} is already registered.` });
        }

        const user  = await User.create({ warriorName, email, password });
        const token = signToken(user);

        res.status(201).json({
            success: true,
            message: `⚔ Welcome, ${user.warriorName}! Your legend begins.`,
            token,
            user: {
                id:          user._id,
                warriorName: user.warriorName,
                email:       user.email,
                accent:      user.accent,
                joinedAt:    user.joinedAt
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   SIGN IN  →  POST /api/auth/login
   Body: { email, password }
───────────────────────────────────────────────────────────── */
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and password are required." });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ success: false, message: "Incorrect email or password." });
        }

        const token = signToken(user);

        res.json({
            success: true,
            message: `⚔ Welcome back, ${user.warriorName}!`,
            token,
            user: {
                id:          user._id,
                warriorName: user.warriorName,
                email:       user.email,
                accent:      user.accent,
                joinedAt:    user.joinedAt
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   GET CURRENT USER  →  GET /api/auth/me
   Header: Authorization: Bearer <token>
───────────────────────────────────────────────────────────── */
router.get("/me", protect, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        res.json({ success: true, user });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   UPDATE ACCENT THEME  →  PATCH /api/auth/theme
   Header: Authorization: Bearer <token>
   Body:   { accent }
───────────────────────────────────────────────────────────── */
router.patch("/theme", protect, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { accent: req.body.accent },
            { new: true }
        ).select("-password");
        res.json({ success: true, message: "Theme saved!", user });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

module.exports = router;