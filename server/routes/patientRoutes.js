const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");

const {
  getDashboard,
  getAppointments,
  bookAppointment,
  getMedicalHistory,
  getPrescriptions,
  getLabReports,
  getBills,
  getNotifications,
  getProfile,
  updateProfile,
} = require("../controllers/patientController");

const db = require("../config/db");

router.get("/", verifyToken, verifyRole("admin"), async (_req, res) => {
  const { rows } = await db.query(`
    SELECT u.id, u.name, u.email, u.role, u.created_at
    FROM users u WHERE u.role = 'patient' ORDER BY u.name
  `);
  res.json(rows);
});

router.delete("/:id", verifyToken, verifyRole("admin"), async (req, res) => {
  try {
    const { rowCount } = await db.query("DELETE FROM users WHERE id = $1 AND role = 'patient'", [req.params.id]);
    if (!rowCount) return res.status(404).json({ message: "Patient not found." });
    res.sendStatus(204);
  } catch (error) {
    if (error.code !== "23503") throw error;
    res.status(409).json({ message: "This patient has linked records and cannot be deleted." });
  }
});

// ================= Dashboard =================
router.get(
  "/dashboard",
  verifyToken,
  verifyRole("patient"),
  getDashboard
);

// ================= Appointments =================
router.get(
  "/appointments",
  verifyToken,
  verifyRole("patient"),
  getAppointments
);

router.post(
  "/appointments/book",
  verifyToken,
  verifyRole("patient"),
  bookAppointment
);

// ================= Medical History =================
router.get(
  "/medical-history",
  verifyToken,
  verifyRole("patient"),
  getMedicalHistory
);

// ================= Prescriptions =================
router.get(
  "/prescriptions",
  verifyToken,
  verifyRole("patient"),
  getPrescriptions
);

// ================= Lab Reports =================
router.get(
  "/lab-reports",
  verifyToken,
  verifyRole("patient"),
  getLabReports
);

router.get("/pharmacy", verifyToken, verifyRole("patient"), async (req, res) => {
  const { rows } = await db.query(`
    SELECT rx.id, rx.medicine_name,
           EXISTS (
             SELECT 1 FROM pharmacy_medicines m
             WHERE lower(m.name) = lower(rx.medicine_name) AND m.stock > 0
           ) AS available
    FROM prescriptions rx JOIN patients p ON p.id = rx.patient_id
    WHERE p.user_id = $1 ORDER BY rx.created_at DESC
  `, [req.user.id]);
  res.json({ data: rows });
});

// ================= Bills =================
router.get(
  "/bills",
  verifyToken,
  verifyRole("patient"),
  getBills
);

// ================= Notifications =================
router.get(
  "/notifications",
  verifyToken,
  verifyRole("patient"),
  getNotifications
);

// ================= Profile =================
router.get(
  "/profile",
  verifyToken,
  verifyRole("patient"),
  getProfile
);

router.put(
  "/profile",
  verifyToken,
  verifyRole("patient"),
  updateProfile
);

module.exports = router;