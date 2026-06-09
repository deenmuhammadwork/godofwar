const mongoose = require("mongoose");
const bcrypt   = require("bcryptjs");

/* ─── User Schema ────────────────────────────────────────────
   Collection: users
   Fields:
     warriorName  – in-game username (unique)
     email        – contact email (unique)
     password     – bcrypt-hashed password
     accent       – profile theme colour preference
     joinedAt     – auto timestamp
──────────────────────────────────────────────────────────────*/
const userSchema = new mongoose.Schema({
    warriorName: {
        type:     String,
        required: [true, "Warrior name is required"],
        unique:   true,
        trim:     true
    },
    email: {
        type:      String,
        required:  [true, "Email is required"],
        unique:    true,
        trim:      true,
        lowercase: true,
        match:     [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"]
    },
    password: {
        type:     String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters"]
    },
    accent: {
        type:    String,
        default: "crimson"
    },
    joinedAt: {
        type:    Date,
        default: Date.now
    }
});

/* ── Hash password before saving ── */
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 12);
});

/* ── Instance method: compare plain password with hash ── */
userSchema.methods.matchPassword = async function (plain) {
    return bcrypt.compare(plain, this.password);
};

module.exports = mongoose.model("User", userSchema);