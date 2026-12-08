import { useState } from "react";
import WorkspacePage from "../../components/common/WorkspacePage";
import api from "../../services/api";

export default function ChangePassword({ role }) {
  const [result, setResult] = useState(null);
  const [pending, setPending] = useState(false);

  async function changePassword(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (values.newPassword !== values.confirmPassword) {
      setResult({ error: true, message: "The passwords do not match." });
      return;
    }

    setPending(true);
    setResult(null);
    try {
      const { data } = await api.put("/auth/password", {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      form.reset();
      setResult({ error: false, message: data.message });
    } catch (failure) {
      setResult({ error: true, message: failure.response?.data?.message || "Could not change the password." });
    } finally {
      setPending(false);
    }
  }

  return (
    <WorkspacePage role={role} title="Account Settings">
      <form className="hospital-panel hospital-form max-w-xl" onSubmit={changePassword}>
        <h2 className="font-bold">Change password</h2>
        <label>Current password<input type="password" name="currentPassword" autoComplete="current-password" required /></label>
        <label>New password<input type="password" name="newPassword" autoComplete="new-password" minLength={8} required /></label>
        <label>Confirm new password<input type="password" name="confirmPassword" autoComplete="new-password" minLength={8} required /></label>
        {result && <p role={result.error ? "alert" : "status"} className={result.error ? "hospital-error" : ""}>{result.message}</p>}
        <button className="auth-primary" disabled={pending}>{pending ? "Saving…" : "Update password"}</button>
      </form>
    </WorkspacePage>
  );
}
