const express = require("express");
const { verifyToken } = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");
const { listMedicines, saveMedicine, listSales, recordSale, listPrescriptions } = require("../controllers/pharmacyController");

const router = express.Router();
router.use(verifyToken, verifyRole("pharmacy"));
router.get("/medicines", listMedicines);
router.post("/medicines", saveMedicine);
router.put("/medicines/:id", saveMedicine);
router.get("/sales", listSales);
router.post("/sales", recordSale);
router.get("/prescriptions", listPrescriptions);
module.exports = router;
