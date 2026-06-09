const express      = require("express");
const router       = express.Router();
const Registration = require("../models/Registration");

/* ─────────────────────────────────────────────────────────────
   CREATE  →  POST /api/registrations
   Body: { warriorName, realName, email, tournament, game,
           rank, paymentMethod, paymentAmount }
───────────────────────────────────────────────────────────── */
router.post("/", async (req, res) => {
    try {
        const reg = new Registration(req.body);
        await reg.save();
        res.status(201).json({ success: true, message: "⚔ Warrior registered!", data: reg });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   READ ALL  →  GET /api/registrations
   Optional query: ?tournament=Ragnarök Open  &game=GoW  &paymentStatus=Paid
───────────────────────────────────────────────────────────── */
router.get("/", async (req, res) => {
    try {
        const filter = {};
        if (req.query.tournament)    filter.tournament    = req.query.tournament;
        if (req.query.game)          filter.game          = req.query.game;
        if (req.query.paymentStatus) filter.paymentStatus = req.query.paymentStatus;

        const regs = await Registration.find(filter).sort({ registeredAt: -1 });
        res.json({ success: true, count: regs.length, data: regs });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   READ ONE  →  GET /api/registrations/:id
───────────────────────────────────────────────────────────── */
router.get("/:id", async (req, res) => {
    try {
        const reg = await Registration.findById(req.params.id);
        if (!reg) return res.status(404).json({ success: false, message: "Registration not found" });
        res.json({ success: true, data: reg });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   UPDATE  →  PUT /api/registrations/:id
   Body: any fields you want to update
───────────────────────────────────────────────────────────── */
router.put("/:id", async (req, res) => {
    try {
        const reg = await Registration.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!reg) return res.status(404).json({ success: false, message: "Registration not found" });
        res.json({ success: true, message: "Registration updated!", data: reg });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   DELETE  →  DELETE /api/registrations/:id
───────────────────────────────────────────────────────────── */
router.delete("/:id", async (req, res) => {
    try {
        const reg = await Registration.findByIdAndDelete(req.params.id);
        if (!reg) return res.status(404).json({ success: false, message: "Registration not found" });
        res.json({ success: true, message: "Registration deleted!" });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

/* ─────────────────────────────────────────────────────────────
   PAYMENT UPDATE (Bonus)  →  PATCH /api/registrations/:id/pay
   Body: { paymentMethod, paymentStatus }
───────────────────────────────────────────────────────────── */
router.patch("/:id/pay", async (req, res) => {
    try {
        const { paymentMethod, paymentStatus } = req.body;
        const reg = await Registration.findByIdAndUpdate(
            req.params.id,
            { paymentMethod, paymentStatus },
            { new: true }
        );
        if (!reg) return res.status(404).json({ success: false, message: "Registration not found" });
        res.json({ success: true, message: `Payment ${paymentStatus}!`, data: reg });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

module.exports = router;