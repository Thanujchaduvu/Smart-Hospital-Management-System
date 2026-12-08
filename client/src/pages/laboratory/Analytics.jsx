import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import WorkspacePage from "../../components/common/WorkspacePage";

export default function Analytics() {
  const { rows, loading, error } = useFetch("/laboratory/tests");
  const totals = Object.entries(rows.reduce((counts, { status }) => {
    counts[status] = (counts[status] || 0) + 1;
    return counts;
  }, Object.create(null)));

  return (
    <WorkspacePage role="laboratory" title="Laboratory Analytics">
      {loading && <p role="status">Loading tests…</p>}
      {error && <p role="alert" className="hospital-error">{error}</p>}
      {!loading && !error && !totals.length && <p>No tests have been recorded.</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        {totals.map(([status, count]) => (
          <Link className="hospital-panel hospital-action" to="/laboratory/tests" key={status}><span>{status}</span><strong>{count}</strong></Link>
        ))}
      </div>
    </WorkspacePage>
  );
}
