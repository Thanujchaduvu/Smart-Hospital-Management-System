const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");

const {
  bookAppointment,
  getAppointments,
} = require("../controllers/patientController");

router.post(
  "/",
  verifyToken,
  verifyRole("patient"),
  bookAppointment
);

router.get(
  "/",
  verifyToken,
  verifyRole("patient"),
  getAppointments
);

module.exports = router;