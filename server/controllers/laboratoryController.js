const db = require("../config/db");

exports.listTests = async (_req, res) => {
  const { rows } = await db.query(`
    SELECT t.id, t.test_name, t.test_type, t.status, t.created_at,
           patient.name AS patient_name, doctor.name AS doctor_name
    FROM lab_tests t
    JOIN patients p ON p.id = t.patient_id
    JOIN users patient ON patient.id = p.user_id
    JOIN doctors d ON d.id = t.doctor_id
    JOIN users doctor ON doctor.id = d.user_id
    ORDER BY t.created_at DESC, t.id DESC
  `);
  res.json({ data: rows });
};

exports.listReports = async (_req, res) => {
  const { rows } = await db.query(`
    SELECT r.id, r.result, r.remarks, r.uploaded_at,
           r.pdf_data IS NOT NULL AS has_pdf, t.test_name, u.name AS patient_name
    FROM lab_reports r
    JOIN lab_tests t ON t.id = r.test_id
    JOIN patients p ON p.id = t.patient_id
    JOIN users u ON u.id = p.user_id
    ORDER BY r.uploaded_at DESC, r.id DESC
  `);
  res.json({ data: rows });
};

exports.saveReport = async (req, res) => {
  const { test_id, result, remarks } = req.body || {};
  const id = Number(test_id);
  if (!Number.isSafeInteger(id) || id <= 0 || typeof result !== "string" || !result.trim()) {
    return res.status(400).json({ message: "Select a test and enter a result." });
  }
  const pdf = req.file?.buffer;
  if (pdf && pdf.subarray(0, 5).toString() !== "%PDF-") {
    return res.status(400).json({ message: "Attach a valid PDF file." });
  }
  const { rows } = await db.query(`
    WITH completed AS (
      UPDATE lab_tests SET status = 'Completed'
      WHERE id = $1 AND lower(status) NOT IN ('completed', 'cancelled')
      RETURNING id
    )
    INSERT INTO lab_reports (test_id, result, remarks, pdf_data, uploaded_by)
    SELECT id, $2, $3, $4, $5 FROM completed
    RETURNING id
  `, [id, result.trim(), typeof remarks === "string" ? remarks.trim() : null, pdf ?? null, req.user.id]);
  if (!rows.length) return res.status(409).json({ message: "This test is no longer available for reporting." });
  res.status(201).json({ data: rows[0] });
};

exports.downloadReport = async (req, res) => {
  const reportId = Number(req.params.id);
  if (!Number.isSafeInteger(reportId) || reportId <= 0) return res.sendStatus(404);
  const patientUserId = req.user.role === "patient" ? req.user.id : null;
  const { rows } = await db.query(`
    SELECT r.pdf_data
    FROM lab_reports r
    JOIN lab_tests t ON t.id = r.test_id
    JOIN patients p ON p.id = t.patient_id
    WHERE r.id = $1 AND (p.user_id = $2 OR $2 IS NULL) AND r.pdf_data IS NOT NULL
  `, [reportId, patientUserId]);
  if (!rows.length) return res.sendStatus(404);
  res.set("Cache-Control", "private, no-store").type("application/pdf").attachment("lab-report.pdf").send(rows[0].pdf_data);
};
