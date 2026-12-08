const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/patient", require("./routes/patientRoutes"));
app.use("/api/patients", require("./routes/patientRoutes"));
app.use("/api/patient/appointments", require("./routes/patientAppointmentRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/doctor/appointments", require("./routes/doctorAppointmentRoutes"));
app.use("/api/doctor", require("./routes/doctorCareRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/departments", require("./routes/departmentRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/billing", require("./routes/billingRoutes"));
app.use("/api/laboratory-staff", require("./routes/laboratoryStaffRoutes"));
app.use("/api/pharmacy-staff", require("./routes/pharmacyStaffRoutes"));
app.use("/api/laboratory", require("./routes/laboratoryRoutes"));
app.use("/api/pharmacy", require("./routes/pharmacyRoutes"));
app.use("/uploads", express.static("uploads"));

app.get("/", (_req, res) => {
  res.json({ success: true, message: "AI Hospital Backend Running" });
});

app.use((error, _req, res, _next) => {
  if (error.status === 400 && error.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON." });
  }
  console.error(error);
  return res.status(500).json({ message: "Server error." });
});

if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, (error) => {
    if (error) {
      const message = error.code === "EADDRINUSE" ? `Port ${port} is already in use.` : error.message;
      console.error(`Server could not start. ${message}`);
      process.exitCode = 1;
      return;
    }
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
