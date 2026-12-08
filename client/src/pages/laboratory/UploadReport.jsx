import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { saveLabReport } from "../../services/laboratoryService";
import WorkspacePage from "../../components/common/WorkspacePage";

export default function UploadReport() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { rows, loading, error } = useFetch("/laboratory/tests");
  const tests = rows.filter(({ status }) => !["completed", "cancelled"].includes(status.toLowerCase()));
  const [pending, setPending] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!form.get("report")?.size) form.delete("report");
    setPending(true);
    setSubmissionError("");
    try {
      await saveLabReport(form);
      navigate("/laboratory/reports");
    } catch (failure) {
      setSubmissionError(failure.response?.data?.message || "Could not save the report.");
    } finally {
      setPending(false);
    }
  }

  return (
    <WorkspacePage role="laboratory" title="Add Laboratory Report">
      {loading && <p role="status">Loading tests…</p>}
      {error && <p role="alert" className="hospital-error">{error}</p>}
      {!loading && !error && !tests.length && <p>No tests are awaiting results. <Link className="hospital-link" to="/laboratory/tests">View tests</Link></p>}
      {tests.length > 0 && (
        <form className="hospital-panel hospital-form max-w-2xl" onSubmit={submit}>
          <label>Test
            <select name="test_id" defaultValue={params.get("test") || ""} required>
              <option value="">Select a test</option>
              {tests.map((test) => <option key={test.id} value={test.id}>{test.test_name} · {test.patient_name}</option>)}
            </select>
          </label>
          <label>Result<textarea name="result" rows={4} required /></label>
          <label>Remarks<textarea name="remarks" rows={3} /></label>
          <label>PDF attachment (optional, up to 5 MB)<input name="report" type="file" accept=".pdf,application/pdf" /></label>
          {submissionError && <p role="alert" className="hospital-error">{submissionError}</p>}
          <button className="auth-primary" disabled={pending}>{pending ? "Saving…" : "Save report"}</button>
        </form>
      )}
    </WorkspacePage>
  );
}
