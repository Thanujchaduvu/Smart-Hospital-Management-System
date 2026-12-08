import { Link } from "react-router-dom";
import WorkspacePage from "../../components/common/WorkspacePage";
import useFetch from "../../hooks/useFetch";

export default function Dashboard() {
  const { rows, loading, error } = useFetch("/laboratory/tests");
  const completed = rows.filter(({ status }) => status.toLowerCase() === "completed").length;
  return (
    <WorkspacePage role="laboratory" title="Laboratory Dashboard">
      {error && <p role="alert" className="hospital-error">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/laboratory/tests" className="hospital-panel hospital-action">
          <span>Test requests</span><strong>{loading || error ? "—" : rows.length}</strong>
        </Link>
        <Link to="/laboratory/reports" className="hospital-panel hospital-action">
          <span>Completed tests</span><strong>{loading || error ? "—" : completed}</strong>
        </Link>
      </div>
      <Link to="/laboratory/upload-report" className="hospital-link">Add a report</Link>
    </WorkspacePage>
  );
}
