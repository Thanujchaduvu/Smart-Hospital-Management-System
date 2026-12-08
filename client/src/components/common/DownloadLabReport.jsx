import { useState } from "react";
import { downloadLabReport } from "../../services/laboratoryService";

export default function DownloadLabReport({ id }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function download() {
    setPending(true);
    setError("");
    try {
      await downloadLabReport(id);
    } catch {
      setError("Could not download the report.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button type="button" className="hospital-link" onClick={download} disabled={pending}>
        {pending ? "Downloading…" : "Download PDF"}
      </button>
      {error && <p role="alert" className="hospital-error">{error}</p>}
    </>
  );
}
