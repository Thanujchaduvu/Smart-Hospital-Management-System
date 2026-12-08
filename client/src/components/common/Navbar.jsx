import { useNavigate } from "react-router-dom";

export default function Navbar({ title = "AI Hospital Dashboard" }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    navigate("/", { replace: true });
  }

  return (
    <header className="hospital-header flex items-center justify-between gap-4 px-8 py-4">
      <div>
        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
        {user?.name && <p className="hospital-subtitle text-sm">{user.name}</p>}
      </div>
      <button type="button" onClick={logout} className="rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-gray-100">
        Log out
      </button>
    </header>
  );
}
