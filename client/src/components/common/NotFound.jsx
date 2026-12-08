import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="auth-screen">
      <div className="auth-card space-y-4">
        <h1 className="text-3xl font-bold">Page unavailable</h1>
        <p className="hospital-subtitle">Check the address or return to your dashboard.</p>
        <Link to="/" className="hospital-link">Go to AI Hospital</Link>
      </div>
    </main>
  );
}
