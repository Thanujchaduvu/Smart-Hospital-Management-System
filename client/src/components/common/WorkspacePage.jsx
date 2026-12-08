import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function WorkspacePage({ role, title, children }) {
  return (
    <div className="hospital-shell flex min-h-screen">
      <Sidebar role={role} />
      <div className="flex-1">
        <Navbar title={title} />
        <main className="mx-auto max-w-7xl space-y-5 p-4 pb-24 sm:p-8 sm:pb-24">
          {children}
        </main>
      </div>
    </div>
  );
}
