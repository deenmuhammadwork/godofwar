const express = require("express");
const router  = express.Router();
const stripe  = require("stripe")(process.env.STRIPE_SECRET_KEY);

/* ─────────────────────────────────────────────────────────────
   CREATE PAYMENT INTENT  →  POST /api/payment/create-intent
   Body: { amount, currency, tournament, warriorName }
   Returns: { clientSecret }
───────────────────────────────────────────────────────────── */
router.post("/create-intent", async (req, res) => {
    try {
        const { amount, currency = "usd", tournament, warriorName } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ success: false, message: "Invalid payment amount." });
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount:   Math.round(amount * 100), // Stripe uses cents
            currency,
            metadata: { tournament, warriorName }
        });

        res.json({
            success:      true,
            clientSecret: paymentIntent.client_secret
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;