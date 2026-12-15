const pool = require("../config/db");

exports.list = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT a.*, p.name AS patient_name, d.name AS doctor_name, d.specialization
      FROM appointments a
      JOIN patients p ON p.id=a.patient_id
      JOIN doctors d ON d.id=a.doctor_id
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `);
    res.json(rows);
  } catch { res.status(500).json({ message: "Could not fetch appointments" }); }
};

exports.create = async (req, res) => {
  try {
    const { patient_id, doctor_id, appointment_date, appointment_time, reason } = req.body;
    if (!patient_id || !doctor_id || !appointment_date || !appointment_time) {
      return res.status(400).json({ message: "Patient, doctor, date and time are required" });
    }
    const [r] = await pool.query(
      "INSERT INTO appointments (patient_id,doctor_id,appointment_date,appointment_time,reason) VALUES (?,?,?,?,?)",
      [patient_id, doctor_id, appointment_date, appointment_time, reason || null]
    );
    res.status(201).json({ id: r.insertId, message: "Appointment booked" });
  } catch (err) {
    if (err.code === "ER_NO_REFERENCED_ROW_2") return res.status(400).json({ message: "Selected patient or doctor does not exist" });
    res.status(500).json({ message: "Could not book appointment" });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Scheduled","Completed","Cancelled"].includes(status)) return res.status(400).json({ message: "Invalid status" });
    const [r] = await pool.query("UPDATE appointments SET status=? WHERE id=?", [status, req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Appointment not found" });
    res.json({ message: "Appointment status updated" });
  } catch { res.status(500).json({ message: "Could not update appointment" }); }
};

exports.remove = async (req, res) => {
  try {
    const [r] = await pool.query("DELETE FROM appointments WHERE id=?", [req.params.id]);
    if (!r.affectedRows) return res.status(404).json({ message: "Appointment not found" });
    res.json({ message: "Appointment deleted" });
  } catch { res.status(500).json({ message: "Could not delete appointment" }); }
};
