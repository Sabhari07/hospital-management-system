const pool = require("../config/db");

exports.list = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM doctors ORDER BY created_at DESC");
    res.json(rows);
  } catch { res.status(500).json({ message: "Could not fetch doctors" }); }
};

exports.create = async (req, res) => {
  try {
    const { name, specialization, phone, email } = req.body;
    if (!name || !specialization) return res.status(400).json({ message: "Name and specialization are required" });
    const [r] = await pool.query(
      "INSERT INTO doctors (name,specialization,phone,email) VALUES (?,?,?,?)",
      [name, specialization, phone || null, email || null]
    );
    res.status(201).json({ id: r.insertId, message: "Doctor created" });
  } catch { res.status(500).json({ message: "Could not create doctor" }); }
};

exports.update = async (req, res) => {
  try {
    const { name, specialization, phone, email } = req.body;
    const [r] = await pool.query(
      "UPDATE doctors SET name=?,specialization=?,phone=?,email=? WHERE id=?",
      [name, specialization, phone || null, email || null, req.params.id]
    );
    if (!r.affectedRows) return res.status(404).json({ message: "Doctor not found" });
    res.json({ message: "Doctor updated" });
  } catch { res.status(500).json({ message: "Could not update doctor" }); }
};

exports.remove = async (req, res) => {
  try {
    const [r] = await pool.query("DELETE FROM doctors WHERE id=?", [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Doctor not found" });
    res.json({ message: "Doctor deleted" });
  } catch (err) {
    if (err.code === "ER_ROW_IS_REFERENCED_2") return res.status(409).json({ message: "Doctor has appointments; cancel or remove them first" });
    res.status(500).json({ message: "Could not delete doctor" });
  }
};
