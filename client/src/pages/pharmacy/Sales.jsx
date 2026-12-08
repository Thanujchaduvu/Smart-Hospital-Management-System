import { useState } from "react";
import useFetch from "../../hooks/useFetch";
import DataTable from "../../components/common/DataTable";
import WorkspacePage from "../../components/common/WorkspacePage";
import { recordSale } from "../../services/pharmacyService";

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const columns = [
  { key: "name", title: "Medicine" },
  { key: "quantity", title: "Quantity" },
  { key: "total", title: "Total", render: ({ total }) => currency.format(total) },
  { key: "created_at", title: "Recorded", render: ({ created_at }) => new Date(created_at).toLocaleString() },
];

export default function Sales({ billing = false }) {
  const [revision, setRevision] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const medicines = useFetch("/pharmacy/medicines", revision);
  const sales = useFetch("/pharmacy/sales", revision);
  const available = medicines.rows.filter(({ stock }) => stock > 0);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      await recordSale({ medicine_id: Number(form.get("medicine_id")), quantity: Number(form.get("quantity")) });
      setRevision((current) => current + 1);
    } catch (failure) {
      setError(failure.response?.data?.message || "Could not record the sale.");
    } finally {
      setPending(false);
    }
  }

  return (
    <WorkspacePage role="pharmacy" title={billing ? "Pharmacy Billing" : "Pharmacy Sales"}>
      {!billing && (
        <form className="hospital-panel hospital-form max-w-2xl" key={revision} onSubmit={submit}>
          <h2 className="font-bold">Record a sale</h2>
          <label>Medicine
            <select name="medicine_id" required>
              <option value="">Select a medicine</option>
              {available.map((row) => <option key={row.id} value={row.id}>{row.name} · {row.stock} in stock</option>)}
            </select>
          </label>
          <label>Quantity<input name="quantity" type="number" min="1" step="1" required /></label>
          {(error || medicines.error) && <p role="alert" className="hospital-error">{error || medicines.error}</p>}
          <button className="auth-primary" disabled={pending || !available.length}>{pending ? "Recording…" : "Record sale"}</button>
        </form>
      )}
      <DataTable columns={columns} {...sales} empty="No sales have been recorded." />
    </WorkspacePage>
  );
}
