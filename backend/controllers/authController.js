const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password, setupKey } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
    if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 characters" });
    // Registration is restricted by a one-time deployment setup key.
    if (!process.env.ADMIN_SETUP_KEY || setupKey !== process.env.ADMIN_SETUP_KEY) {
      return res.status(403).json({ message: "Administrator registration is disabled or setup key is incorrect" });
    }
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length) return res.status(409).json({ message: "Email already registered" });
    const hash = await bcrypt.hash(password, 12);
    const [result] = await pool.query("INSERT INTO users (name,email,password) VALUES (?,?,?)", [name, email, hash]);
    res.status(201).json({ message: "Administrator created", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "Could not register administrator" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.query("SELECT id,name,email,password,role FROM users WHERE email = ?", [email]);
    if (!rows.length || !(await bcrypt.compare(password || "", rows[0].password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const user = rows[0];
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "8h" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch {
    res.status(500).json({ message: "Login failed" });
  }
};
