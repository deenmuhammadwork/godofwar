const mongoose = require("mongoose");

/* ─── Database Schema ────────────────────────────────────────
   Collection: registrations
   Fields:
     warriorName   – player's in-game name
     realName      – real name (optional)
     email         – contact email
     tournament    – which tournament they joined
     game          – which game (GoW / Ragnarok / Ascension)
     rank          – self-reported rank
     paymentMethod – payment type chosen
     paymentStatus – Pending / Paid / Failed
     paymentAmount – registration fee in USD
     registeredAt  – auto timestamp
──────────────────────────────────────────────────────────────*/
const registrationSchema = new mongoose.Schema({
    warriorName: {
        type: String,
        required: [true, "Warrior name is required"],
        trim: true
    },
    realName: {
        type: String,
        trim: true,
        default: ""
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true
    },
    tournament: {
        type: String,
        required: [true, "Tournament selection is required"],
        enum: ["Midgard Championship", "Ragnarök Open", "Ascension Cup", "Nine Realms Grand Prix", "Asgard Invitational"]
    },
    game: {
        type: String,
        required: true,
        enum: ["GoW", "Ragnarok", "Ascension"]
    },
    rank: {
        type: String,
        enum: ["Top", "Mid", "Low"],
        default: "Mid"
    },
    paymentMethod: {
        type: String,
        enum: ["JazzCash", "EasyPaisa", "Stripe", "PayPal", "USDT", "Bitcoin", "Ethereum"],
        default: "JazzCash"
    },
    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid", "Failed"],
        default: "Pending"
    },
    paymentAmount: {
        type: Number,
        default: 10   // $10 registration fee
    },
    registeredAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Registration", registrationSchema);