import { useState } from "react";
import useFetch from "../../hooks/useFetch";
import DataTable from "../../components/common/DataTable";
import WorkspacePage from "../../components/common/WorkspacePage";
import { saveMedicine } from "../../services/pharmacyService";

const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const columns = [
  { key: "name", title: "Medicine" },
  { key: "stock", title: "Stock" },
  { key: "price", title: "Unit price", render: ({ price }) => currency.format(price) },
];

export default function Inventory({ manage = false }) {
  const [revision, setRevision] = useState(0);
  const [editing, setEditing] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const data = useFetch("/pharmacy/medicines", revision);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      await saveMedicine(editing?.id, {
        name: form.get("name"),
        stock: Number(form.get("stock")),
        price: Number(form.get("price")),
      });
      setEditing(null);
      setRevision((current) => current + 1);
    } catch (failure) {
      setError(failure.response?.data?.message || "Could not save the medicine.");
    } finally {
      setPending(false);
    }
  }

  return (
    <WorkspacePage role="pharmacy" title={manage ? "Medicines" : "Pharmacy Inventory"}>
      {manage && (
        <form className="hospital-panel hospital-form max-w-2xl" onSubmit={submit} key={editing?.id ?? revision}>
          <h2 className="font-bold">{editing ? "Edit medicine" : "Add medicine"}</h2>
          <label>Medicine name<input name="name" maxLength={160} required defaultValue={editing?.name} /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Stock<input name="stock" type="number" min="0" step="1" required defaultValue={editing?.stock} /></label>
            <label>Unit price (INR)<input name="price" type="number" min="0" step=".01" required defaultValue={editing?.price} /></label>
          </div>
          {error && <p role="alert" className="hospital-error">{error}</p>}
          <div className="flex gap-4">
            <button className="auth-primary" disabled={pending}>{pending ? "Saving…" : "Save medicine"}</button>
            {editing && <button type="button" className="hospital-link" onClick={() => { setEditing(null); setError(""); }}>Cancel</button>}
          </div>
        </form>
      )}
      <DataTable {...data} columns={manage ? [...columns, { key: "edit", title: "Action", render: (row) => (
        <button type="button" className="hospital-link" disabled={pending} onClick={() => { setEditing(row); setError(""); }}>Edit</button>
      ) }] : columns} empty="The pharmacy inventory is empty." />
    </WorkspacePage>
  );
}
