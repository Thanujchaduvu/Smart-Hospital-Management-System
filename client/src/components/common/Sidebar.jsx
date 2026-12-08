import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaHeartbeat,
  FaUserMd,
  FaUsers,
  FaBoxes,
  FaPrescriptionBottleAlt,
  FaShoppingCart,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaHospital,
  FaChartBar,
  FaMoneyBill,
  FaCog,
  FaSignOutAlt,
  FaFlask,
  FaVial,
  FaCapsules,
  FaFileMedical,
  FaBell,
} from "react-icons/fa";
import { MdScience } from "react-icons/md";

export default function Sidebar({ role }) {
  const location = useLocation();
  const navigate = useNavigate();

  // ===========================
  // ADMIN MENU
  // ===========================

  const adminMenus = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Doctors",
      path: "/admin/doctors",
      icon: <FaUserMd />,
    },
    {
      name: "Patients",
      path: "/admin/patients",
      icon: <FaUsers />,
    },
    {
      name: "Appointments",
      path: "/admin/appointments",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Departments",
      path: "/admin/departments",
      icon: <FaHospital />,
    },
    {
      name: "Billing",
      path: "/admin/billing",
      icon: <FaMoneyBill />,
    },
    {
      name: "Laboratory Staff",
      path: "/admin/laboratory-staff",
      icon: <MdScience />,
    },
    {
      name: "Reports",
      path: "/admin/reports",
      icon: <FaChartBar />,
    },
    {
      name: "Settings",
      path: "/admin/settings",
      icon: <FaCog />,
    },
    {
      name: "Pharmacy Staff",
      path: "/admin/pharmacy-staff",
      icon: <FaCapsules />,
    },
  ];

  // ===========================
  // DOCTOR MENU
  // ===========================

  const doctorMenus = [
    {
      name: "Dashboard",
      path: "/doctor/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Appointments",
      path: "/doctor/appointments",
      icon: <FaCalendarAlt />,
    },
    {
      name: "Patients",
      path: "/doctor/patients",
      icon: <FaUsers />,
    },
    {
      name: "Prescriptions",
      path: "/doctor/prescriptions",
      icon: <FaPrescriptionBottleAlt />,
    },
    { name: "Request Lab Test", path: "/doctor/lab-tests", icon: <FaFlask /> },
    {
      name: "Settings",
      path: "/doctor/settings",
      icon: <FaCog />,
    },
  ];

  // ===========================
  // PATIENT MENU
  // ===========================

  const patientMenus = [
    {
      name: "Dashboard",
      path: "/patient/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Book Appointment",
      path: "/patient/book-appointment",
      icon: <FaCalendarAlt />,
    },
    {
      name: "My Appointments",
      path: "/patient/appointments",
      icon: "📋",
    },
    {
      name: "Billing",
      path: "/patient/billing",
      icon: "💳",
    },
    {
      name: "Lab Reports",
      path: "/patient/lab-reports",
      icon: "🧪",
    },
    {
      name: "Pharmacy",
      path: "/patient/pharmacy",
      icon: "💊",
    },
    {
      name: "Prescriptions",
      path: "/patient/prescriptions",
      icon: "📄",
    },
    { name: "Visit History", path: "/patient/medical-history", icon: <FaFileMedical /> },
    { name: "Notifications", path: "/patient/notifications", icon: <FaBell /> },
    {
      name: "Profile",
      path: "/patient/profile",
      icon: "👤",
    },
    {
      name: "Settings",
      path: "/patient/settings",
      icon: "⚙️",
    },
  ];

  // ===========================
  // LABORATORY MENU
  // ===========================

  const laboratoryMenus = [
    {
      name: "Dashboard",
      path: "/laboratory/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Laboratory Tests",
      path: "/laboratory/tests",
      icon: <FaFlask />,
    },
    {
      name: "Upload Reports",
      path: "/laboratory/upload-report",
      icon: <FaVial />,
    },
    {
      name: "Reports",
      path: "/laboratory/reports",
      icon: <FaFileMedical />,
    },
    {
      name: "Analytics",
      path: "/laboratory/analytics",
      icon: <FaChartBar />,
    },
    {
      name: "Settings",
      path: "/laboratory/settings",
      icon: <FaCog />,
    },
  ];

  const pharmacyMenus = [
  {
    name: "Dashboard",
    path: "/pharmacy/dashboard",
    icon: <FaHome />,
  },
  {
    name: "Inventory",
    path: "/pharmacy/inventory",
    icon: <FaBoxes />,
  },
  {
    name: "Medicines",
    path: "/pharmacy/medicines",
    icon: <FaCapsules />,
  },
  {
    name: "Prescriptions",
    path: "/pharmacy/prescriptions",
    icon: <FaPrescriptionBottleAlt />,
  },
  {
    name: "Sales",
    path: "/pharmacy/sales",
    icon: <FaShoppingCart />,
  },
  {
    name: "Billing",
    path: "/pharmacy/billing",
    icon: <FaMoneyBillWave />,
  },
  {
    name: "Analytics",
    path: "/pharmacy/analytics",
    icon: <FaChartBar />,
  },
  {
    name: "Settings",
    path: "/pharmacy/settings",
    icon: <FaCog />,
  },
];

  // ===========================
  // SELECT MENU
  // ===========================

  let menu;

  switch (role) {
    case "admin":
      menu = adminMenus;
      break;

    case "doctor":
      menu = doctorMenus;
      break;

    case "patient":
      menu = patientMenus;
      break;

    case "laboratory":
      menu = laboratoryMenus;
      break;
    
    case "pharmacy":
      menu = pharmacyMenus;
      break;

    default:
      menu = [];
  }

  // ===========================
  // LOGOUT
  // ===========================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <aside className="hospital-sidebar">

      {/* Logo */}

      <div className="px-5 py-5 border-b border-white/15">
        <div className="hospital-brand flex items-center gap-3 text-xl font-bold">
          <span className="hospital-brand-mark"><FaHeartbeat aria-hidden="true" /></span>
          AI Hospital
        </div>
      </div>

      {/* Menu */}

      <nav className="flex-1 p-4 space-y-1">

        {menu.length > 0 ? (

          menu.map((item) => (

            <Link
              key={item.path}
              to={item.path}
              aria-current={location.pathname === item.path ? "page" : undefined}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                location.pathname === item.path
                  ? "font-semibold"
                  : ""
              }`}
            >
              <span className="text-lg">
                {item.icon}
              </span>

              <span className="font-medium">
                {item.name}
              </span>

            </Link>

          ))

        ) : (

          <p className="text-center text-red-400">
            No menu available for role: {role}
          </p>

        )}

      </nav>

      {/* Logout */}

      <div className="sidebar-footer p-4 border-t border-white/15">

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 border border-white/25 hover:bg-white/10 px-4 py-3 rounded-lg transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </aside>
  );
}