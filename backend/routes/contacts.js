const express = require("express");
const router  = express.Router();
const Contact = require("../models/Contact");

/* ─────────────────────────────────────────────────────────────
   CREATE  →  POST /api/contacts
   Body: { name, email, subject, message }
───────────────────────────────────────────────────────────── */
router.post("/", async (req, res) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(201).json({
            success: true,
            message: "📨 Raven received!",
            data:    contact
        });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   READ ALL  →  GET /api/contacts
   (Admin use — returns all messages, newest first)
───────────────────────────────────────────────────────────── */
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ sentAt: -1 });
        res.json({ success: true, count: contacts.length, data: contacts });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   DELETE  →  DELETE /api/contacts/:id
   (Admin use)
───────────────────────────────────────────────────────────── */
router.delete("/:id", async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) return res.status(404).json({ success: false, message: "Message not found" });
        res.json({ success: true, message: "Message deleted." });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;