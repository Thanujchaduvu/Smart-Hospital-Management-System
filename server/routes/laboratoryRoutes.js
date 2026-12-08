const express = require("express");
const multer = require("multer");
const { verifyToken } = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");
const { listTests, listReports, saveReport, downloadReport } = require("../controllers/laboratoryController");

const router = express.Router();
const upload = multer({ limits: { fileSize: 5 * 1024 * 1024, fields: 3, files: 1 } });
router.use(verifyToken);
router.get("/tests", verifyRole("laboratory"), listTests);
router.get("/reports", verifyRole("laboratory"), listReports);
router.get("/reports/:id/file", verifyRole("laboratory", "patient"), downloadReport);
router.post("/reports", verifyRole("laboratory"), upload.single("report"), saveReport);
router.use((error, _req, res, next) => {
  if (!(error instanceof multer.MulterError)) return next(error);
  return res.status(400).json({ message: "Attach a single PDF of up to 5 MB." });
});
module.exports = router;
