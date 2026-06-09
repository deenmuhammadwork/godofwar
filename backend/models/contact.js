const mongoose = require("mongoose");

/* ─── Contact Schema ─────────────────────────────────────────
   Collection: contacts
   Fields:
     name      – sender's name
     email     – sender's email
     subject   – message subject
     message   – message body
     sentAt    – auto timestamp
──────────────────────────────────────────────────────────────*/
const contactSchema = new mongoose.Schema({
    name: {
        type:     String,
        required: [true, "Name is required"],
        trim:     true
    },
    email: {
        type:      String,
        required:  [true, "Email is required"],
        trim:      true,
        lowercase: true,
        match:     [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"]
    },
    subject: {
        type:     String,
        required: [true, "Subject is required"],
        trim:     true
    },
    message: {
        type:      String,
        required:  [true, "Message is required"],
        minlength: [10, "Message must be at least 10 characters"]
    },
    sentAt: {
        type:    Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Contact", contactSchema);