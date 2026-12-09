import { useCallback, useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/common/Sidebar";
import Navbar from "../../components/common/Navbar";

import DashboardCards from "../../components/patient/DashboardCards";
import QuickActions from "../../components/patient/QuickActions";
import UpcomingAppointment from "../../components/patient/UpcomingAppointment";
import PrescriptionWidget from "../../components/patient/PrescriptionWidget";
import LabReportWidget from "../../components/patient/LabReportWidget";
import BillingWidget from "../../components/patient/BillingWidget";
import NotificationWidget from "../../components/patient/NotificationWidget";
import AIFloatingButton from "../../components/ai/AIFloatingButton";

export default function Dashboard() {
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(true);
  const [failedSections, setFailedSections] = useState([]);

  const [dashboard, setDashboard] = useState({
    appointments: [],
    prescriptions: [],
    reports: [],
    bills: [],
    notifications: [],
  });

  const loadDashboard = useCallback(async () => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [
        appointments,
        prescriptions,
        reports,
        bills,
        notifications,
      ] = await Promise.allSettled([
        axios.get(
          `${import.meta.env.VITE_API_URL}/api/patient/appointments`,
          { headers }
        ),

        axios.get(
          `${import.meta.env.VITE_API_URL}/api/patient/prescriptions`,
          { headers }
        ),

        axios.get(
          `${import.meta.env.VITE_API_URL}/api/patient/lab-reports`,
          { headers }
        ),

        axios.get(
          `${import.meta.env.VITE_API_URL}/api/patient/bills`,
          { headers }
        ),
        axios.get(
          `${import.meta.env.VITE_API_URL}/api/patient/notifications`,
          { headers }
        ),
      ]);

      setDashboard({
        appointments:
          appointments.value?.data.appointments || [],

        prescriptions:
          prescriptions.value?.data.prescriptions || [],

        reports:
          reports.value?.data.reports || [],

        bills:
          bills.value?.data.bills || [],


        notifications: notifications.value?.data.notifications || [],
      });

      const sections = [
        [appointments, "appointments"],
        [prescriptions, "prescriptions"],
        [reports, "lab reports"],
        [bills, "billing"],
        [notifications, "notifications"],
      ];
      setFailedSections(sections.filter(([result]) => result.status === "rejected").map(([, name]) => name));
    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }, [token]);

  useEffect(() => {
    const start = window.setTimeout(() => {
      loadDashboard();
    }, 0);
    return () => window.clearTimeout(start);
  }, [loadDashboard]);

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar role="patient" />

      <div className="flex-1">

        <Navbar title="Patient Dashboard" />

        <div className="p-8">

          {failedSections.length > 0 && (
            <p role="alert" className="hospital-error mb-4">
              Could not load {failedSections.join(", ")}. Refresh the page to try again.
            </p>
          )}
          <DashboardCards
            dashboard={dashboard}
            loading={loading}
            failedSections={failedSections}
          />

          <QuickActions />

          <UpcomingAppointment
            appointments={dashboard.appointments}
            loading={loading}
            unavailable={failedSections.includes("appointments")}
          />

          <div className="grid lg:grid-cols-3 gap-6 mt-8">

            <PrescriptionWidget
              prescriptions={dashboard.prescriptions}
            />

            <LabReportWidget
              reports={dashboard.reports}
            />

            <BillingWidget bills={dashboard.bills} />

          </div>

          <div className="grid lg:grid-cols-2 gap-6 mt-8">

            <NotificationWidget
              notifications={dashboard.notifications}
            />


          </div>


        </div>

      </div>

      <AIFloatingButton />

    </div>
  );
}
