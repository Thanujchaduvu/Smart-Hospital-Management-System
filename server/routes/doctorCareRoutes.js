const express = require("express");
const db = require("../config/db");
const { verifyToken } = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");

const router = express.Router();
router.use(verifyToken, verifyRole("doctor"));

router.get("/patients", async (req, res) => {
  const { rows } = await db.query(`
    SELECT DISTINCT p.id, u.name, u.email
    FROM appointments a
    JOIN doctors d ON d.id = a.doctor_id
    JOIN patients p ON p.id = a.patient_id
    JOIN users u ON u.id = p.user_id
    WHERE d.user_id = $1 ORDER BY u.name
  `, [req.user.id]);
  res.json({ data: rows });
});

router.get("/patients/:id/history", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.sendStatus(404);
  const { rows } = await db.query(`
    SELECT a.id, a.appointment_date, a.reason, a.status
    FROM appointments a JOIN doctors d ON d.id = a.doctor_id
    WHERE a.patient_id = $1 AND d.user_id = $2 ORDER BY a.appointment_date DESC
  `, [id, req.user.id]);
  res.json({ data: rows });
});

router.post("/lab-tests", async (req, res) => {
  const { patient_id, test_name, test_type } = req.body || {};
  if (!Number.isInteger(patient_id) || patient_id <= 0 ||
      typeof test_name !== "string" || !test_name.trim() || test_name.length > 160) {
    return res.status(400).json({ message: "Choose a patient and enter a test name." });
  }
  const { rows } = await db.query(`
    INSERT INTO lab_tests (patient_id, doctor_id, test_name, test_type)
    SELECT $1, d.id, $3, $4 FROM doctors d WHERE d.user_id = $2
    AND EXISTS (SELECT 1 FROM appointments a WHERE a.doctor_id = d.id AND a.patient_id = $1)
    RETURNING id
  `, [patient_id, req.user.id, test_name.trim(), typeof test_type === "string" ? test_type.trim() : null]);
  if (!rows.length) return res.status(404).json({ message: "Patient not found." });
  res.status(201).json({ data: rows[0] });
});

router.post("/prescriptions", async (req, res) => {
  const { patient_id, medicine_name, dosage, frequency, duration, instructions } = req.body || {};
  const fields = [medicine_name, dosage, frequency, duration];
  if (!Number.isInteger(patient_id) || patient_id <= 0 || fields.some((field) => typeof field !== "string" || !field.trim())) {
    return res.status(400).json({ message: "Choose a patient and complete the prescription fields." });
  }
  const { rows } = await db.query(`
    INSERT INTO prescriptions (patient_id, doctor_id, medicine_name, dosage, frequency, duration, instructions)
    SELECT $1, d.id, $3, $4, $5, $6, $7 FROM doctors d WHERE d.user_id = $2
    AND EXISTS (SELECT 1 FROM appointments a WHERE a.doctor_id = d.id AND a.patient_id = $1)
    RETURNING id
  `, [patient_id, req.user.id, ...fields.map((field) => field.trim()), typeof instructions === "string" ? instructions.trim() : null]);
  if (!rows.length) return res.status(404).json({ message: "Patient not found." });
  res.status(201).json({ data: rows[0] });
});

module.exports = router;
