const pool = require("../config/db");

exports.list = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM patients ORDER BY created_at DESC");
    res.json(rows);
  } catch { res.status(500).json({ message: "Could not fetch patients" }); }
};

exports.create = async (req, res) => {
  try {
    const { name, age, gender, phone, email, address } = req.body;
    if (!name || !Number.isInteger(Number(age)) || Number(age) < 0 || !["Male","Female","Other"].includes(gender)) {
      return res.status(400).json({ message: "Valid name, age and gender are required" });
    }
    const [r] = await pool.query(
      "INSERT INTO patients (name,age,gender,phone,email,address) VALUES (?,?,?,?,?,?)",
      [name, Number(age), gender, phone || null, email || null, address || null]
    );
    res.status(201).json({ id: r.insertId, message: "Patient created" });
  } catch { res.status(500).json({ message: "Could not create patient" }); }
};

exports.update = async (req, res) => {
  try {
    const { name, age, gender, phone, email, address } = req.body;
    const [r] = await pool.query(
      "UPDATE patients SET name=?,age=?,gender=?,phone=?,email=?,address=? WHERE id=?",
      [name, Number(age), gender, phone || null, email || null, address || null, req.params.id]
    );
    if (!r.affectedRows) return res.status(404).json({ message: "Patient not found" });
    res.json({ message: "Patient updated" });
  } catch { res.status(500).json({ message: "Could not update patient" }); }
};

exports.remove = async (req, res) => {
  try {
    const [r] = await pool.query("DELETE FROM patients WHERE id=?", [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Patient not found" });
    res.json({ message: "Patient deleted" });
  } catch (err) {
    if (err.code === "ER_ROW_IS_REFERENCED_2") return res.status(409).json({ message: "Patient has appointments; cancel or remove them first" });
    res.status(500).json({ message: "Could not delete patient" });
  }
};
