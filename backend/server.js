const express    = require("express");
const mongoose   = require("mongoose");
const cors       = require("cors");
const path       = require("path");

require("dotenv").config();

const app  = express();
const PORT = 3000;

/* ─── Middleware ─────────────────────────────────────────── */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the frontend folder as static files
app.use(express.static(path.join(__dirname, "../frontend")));

/* ─── MongoDB Connection ─────────────────────────────────── */
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected → gow_tournament"))
    .catch(err => console.error("❌ MongoDB error:", err));

/* ─── Routes ─────────────────────────────────────────────── */
app.use("/api/registrations", require("./routes/registrations"));
app.use("/api/players",       require("./routes/players"));
app.use("/api/tournaments",   require("./routes/Tournaments"));
app.use("/api/teams",         require("./routes/Teams"));
const authRouter = require("./routes/auth");
app.use("/api/auth", authRouter);
const contactsRouter = require("./routes/contacts");
app.use("/api/contacts", contactsRouter);
const paymentRouter = require("./routes/payment");
app.use("/api/payment", paymentRouter);

/* ─── Root check ─────────────────────────────────────────── */
app.get("/api", (req, res) => {
    res.json({ message: "⚔ God of War Full-Stack API is running!", version: "2.0" });
});

app.listen(PORT, () => {
    console.log(`\n⚔  God of War API  →  http://localhost:${PORT}`);
    console.log(`   Registrations  →  http://localhost:${PORT}/api/registrations`);
    console.log(`   Players        →  http://localhost:${PORT}/api/players`);
    console.log(`   Tournaments    →  http://localhost:${PORT}/api/tournaments`);
    console.log(`   Teams          →  http://localhost:${PORT}/api/teams`);
    console.log(`   Admin Panel    →  http://localhost:${PORT}/admin.html\n`);
});