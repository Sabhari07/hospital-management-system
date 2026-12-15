require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const auth = require("./middleware/authMiddleware");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", async (req, res) => {
  try { await pool.query("SELECT 1"); res.json({ status: "ok", database: "connected" }); }
  catch { res.status(500).json({ status: "error", database: "disconnected" }); }
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/patients", auth, require("./routes/patientRoutes"));
app.use("/api/doctors", auth, require("./routes/doctorRoutes"));
app.use("/api/appointments", auth, require("./routes/appointmentRoutes"));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`API running at http://localhost:${port}`));
