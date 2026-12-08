import { useState } from "react";
import WorkspacePage from "../../components/common/WorkspacePage";
import api from "../../services/api";
import useFetch from "../../hooks/useFetch";

const forms = {
  prescription: {
    title: "Write a Prescription",
    path: "/doctor/prescriptions",
    fields: [
      ["medicine_name", "Medicine", true],
      ["dosage", "Dosage", true],
      ["frequency", "Frequency", true],
      ["duration", "Duration", true],
      ["instructions", "Instructions", false],
    ],
  },
  lab: {
    title: "Request a Laboratory Test",
    path: "/doctor/lab-tests",
    fields: [["test_name", "Test name", true], ["test_type", "Test category", false]],
  },
};

export default function Prescription({ type = "prescription" }) {
  const { title, path, fields } = forms[type];
  const patients = useFetch("/doctor/patients");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setPending(true);
    setError("");
    setMessage("");
    try {
      await api.post(path, { ...values, patient_id: Number(values.patient_id) });
      setMessage("Saved successfully.");
      form.reset();
    } catch (failure) {
      setError(failure.response?.data?.message || "Could not save this record.");
    } finally {
      setPending(false);
    }
  }

  return (
    <WorkspacePage role="doctor" title={title}>
      {patients.error && <p role="alert" className="hospital-error">{patients.error}</p>}
      {patients.loading && <p role="status">Loading patients…</p>}
      {!patients.loading && !patients.error && !patients.rows.length && <p>No patients with appointments are available.</p>}
      {patients.rows.length > 0 && (
        <form className="hospital-panel hospital-form max-w-2xl" onSubmit={save}>
          <label>Patient
            <select name="patient_id" required>
              <option value="">Select a patient</option>
              {patients.rows.map((patient) => <option key={patient.id} value={patient.id}>{patient.name}</option>)}
            </select>
          </label>
          {fields.map(([name, label, required]) => (
            <label key={name}>{label}<input name={name} maxLength={160} required={required} /></label>
          ))}
          {message && <p role="status">{message}</p>}
          {error && <p role="alert" className="hospital-error">{error}</p>}
          <button className="auth-primary" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
        </form>
      )}
    </WorkspacePage>
  );
}
