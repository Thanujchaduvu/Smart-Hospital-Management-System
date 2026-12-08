import { lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Authentication
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

// Protected Route
import ProtectedRoute from "../components/common/ProtectedRoute";

// Admin Pages
import Dashboard from "../pages/admin/Dashboard";
import DoctorManagement from "../pages/admin/DoctorManagement";
import Patients from "../pages/admin/Patients";
import Appointments from "../pages/admin/Appointments";
import Departments from "../pages/admin/Departments";
import ChangePassword from "../pages/common/ChangePassword";
import NotFound from "../components/common/NotFound";
import AddDoctor from "../pages/admin/AddDoctor";
import LaboratoryStaff from "../pages/admin/LaboratoryStaff";
import PharmacyStaff from "../pages/admin/PharmacyStaff";


// Patient Dashboard
import PatientDashboard from "../pages/patient/Dashboard";
import BookAppointment from "../pages/patient/BookAppointment";
import MyAppointments from "../pages/patient/MyAppointments";
import Billing from "../pages/patient/Billing";
import LabReports from "../pages/patient/LabReports";
import Pharmacy from "../pages/patient/Pharmacy";
import Prescriptions from "../pages/patient/Prescriptions";
import Profile from "../pages/patient/Profile";
import PatientHistory from "../pages/patient/MedicalHistory";
import PatientNotifications from "../pages/patient/Notifications";

// Doctor Dashboard
import DoctorDashboard from "../pages/doctor/Dashboard";
import DoctorAppointments from "../pages/doctor/Appointments";

//Laboratory
import LaboratoryDashboard from "../pages/laboratory/Dashboard";
import LaboratoryTests from "../pages/laboratory/Tests";
import UploadReport from "../pages/laboratory/UploadReport";
import LaboratoryReports from "../pages/laboratory/Reports";
import LaboratoryAnalytics from "../pages/laboratory/Analytics";


//pharmacy
import PharmacyDashboard from "../pages/pharmacy/Dashboard";
import PharmacyInventory from "../pages/pharmacy/Inventory";
import PharmacyMedicines from "../pages/pharmacy/Medicines";
import PharmacyBilling from "../pages/pharmacy/Billing";
import PharmacySales from "../pages/pharmacy/Sales";
import PharmacyPrescriptions from "../pages/pharmacy/Prescriptions";
import PharmacyAnalytics from "../pages/pharmacy/Analytics";
import DoctorPatients from "../pages/doctor/Patients";
import DoctorMedicalHistory from "../pages/doctor/MedicalHistory";
import Prescription from "../pages/doctor/Prescription";
import RequestLabTest from "../pages/doctor/RequestLabTest";

const Reports = lazy(() => import("../pages/admin/Reports"));
const AdminBilling = lazy(() => import("../pages/admin/Billing"));

const workspaceRoutes = {
  doctor: [
    ["patients", <DoctorPatients />],
    ["patients/:id", <DoctorMedicalHistory />],
    ["prescriptions", <Prescription />],
    ["lab-tests", <RequestLabTest />],
    ["settings", <ChangePassword role="doctor" />],
  ],
  patient: [
    ["medical-history", <PatientHistory />],
    ["notifications", <PatientNotifications />],
  ],
  pharmacy: [
    ["inventory", <PharmacyInventory />],
    ["medicines", <PharmacyMedicines />],
    ["prescriptions", <PharmacyPrescriptions />],
    ["sales", <PharmacySales />],
    ["billing", <PharmacyBilling />],
    ["analytics", <PharmacyAnalytics />],
    ["settings", <ChangePassword role="pharmacy" />],
  ],
};

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= Authentication ================= */}

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/reset-password/:token"
          element={<ResetPassword />}
        />

        {/* ================= Admin ================= */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/doctors"
          element={
            <ProtectedRoute role="admin">
              <DoctorManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/doctors/add"
          element={
            <ProtectedRoute role="admin">
              <AddDoctor />
            </ProtectedRoute>
         }
        />

        <Route
          path="/admin/patients"
          element={
            <ProtectedRoute role="admin">
              <Patients />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/appointments"
          element={
            <ProtectedRoute role="admin">
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute role="admin">
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/billing"
          element={
            <ProtectedRoute role="admin">
              <AdminBilling />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/departments"
          element={
            <ProtectedRoute role="admin">
              <Departments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/laboratory-staff"
          element={
            <ProtectedRoute role="admin">
              <LaboratoryStaff />
            </ProtectedRoute>
         }
        />

        <Route
          path="/admin/pharmacy-staff"
          element={
            <ProtectedRoute role="admin">
              <PharmacyStaff />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute role="admin">
              <ChangePassword role="admin" />
            </ProtectedRoute>
          }
        />

        {/* ================= Patient ================= */}

        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute role="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/book-appointment"
          element={
            <ProtectedRoute role="patient">
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <ProtectedRoute role="patient">
              <MyAppointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/billing"
          element={<ProtectedRoute role="patient">
            <Billing />
          </ProtectedRoute>
        }
         />

        <Route
          path="/patient/lab-reports"
          element={
            <ProtectedRoute role="patient">
              <LabReports />
            </ProtectedRoute>} />

        <Route
          path="/patient/pharmacy"
          element={<ProtectedRoute role="patient">
            <Pharmacy />
          </ProtectedRoute>} />

        <Route
          path="/patient/prescriptions"
          element={<ProtectedRoute role="patient">
            <Prescriptions />
          </ProtectedRoute>} />

        <Route
          path="/patient/profile"
          element={<ProtectedRoute role="patient">
            <Profile />
          </ProtectedRoute>} />

        <Route
          path="/patient/settings" element={<ProtectedRoute role="patient">
            <ChangePassword role="patient" />
          </ProtectedRoute>} />



        {/* ================= Doctor ================= */}

        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute role="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/appointments"
          element={
            <ProtectedRoute role="doctor">
              <DoctorAppointments />
            </ProtectedRoute>
         }
        />
        {/* ================= Laboratory ================= */}

        <Route
          path="/laboratory/dashboard"
          element={
            <ProtectedRoute role="laboratory">
              <LaboratoryDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/laboratory/tests"
          element={
            <ProtectedRoute role="laboratory">
              <LaboratoryTests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/laboratory/upload-report"
          element={
            <ProtectedRoute role="laboratory">
              <UploadReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/laboratory/reports"
          element={
            <ProtectedRoute role="laboratory">
              <LaboratoryReports />
            </ProtectedRoute>
         }
        />

        <Route
          path="/laboratory/analytics"
          element={
            <ProtectedRoute role="laboratory">
              <LaboratoryAnalytics />
            </ProtectedRoute>
         }
        />

        <Route
          path="/laboratory/settings"
          element={
            <ProtectedRoute role="laboratory">
              <ChangePassword role="laboratory" />
            </ProtectedRoute>
        }
        />

        {/* ================= pharmacy ================= */}

        <Route
          path="/pharmacy/dashboard"
          element={
            <ProtectedRoute role="pharmacy">
              <PharmacyDashboard />
            </ProtectedRoute>
          }
        />
        {/* ================= 404 ================= */}

        {Object.entries(workspaceRoutes).flatMap(([role, routes]) =>
          routes.map(([path, page]) => (
            <Route
              key={`/${role}/${path}`}
              path={`/${role}/${path}`}
              element={<ProtectedRoute role={role}>{page}</ProtectedRoute>}
            />
          ))
        )}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}