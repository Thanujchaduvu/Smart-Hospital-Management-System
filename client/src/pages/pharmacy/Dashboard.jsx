import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import WorkspacePage from "../../components/common/WorkspacePage";

export default function Dashboard({ analytics = false }) {
  const inventory = useFetch("/pharmacy/medicines");
  const sales = useFetch("/pharmacy/sales");
  const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
  const metrics = [
    { label: "Medicines", value: inventory.rows.length, path: "/pharmacy/medicines", source: inventory },
    { label: "Low stock (under 10)", value: inventory.rows.filter((item) => item.stock < 10).length, path: "/pharmacy/inventory", source: inventory },
    { label: "Recorded sales", value: sales.rows.length, path: "/pharmacy/sales", source: sales },
    { label: "Total sales value", value: currency.format(sales.rows.reduce((sum, row) => sum + Number(row.total), 0)), path: "/pharmacy/billing", source: sales },
  ];
  return (
    <WorkspacePage role="pharmacy" title={analytics ? "Pharmacy Analytics" : "Pharmacy Dashboard"}>
      {(inventory.error || sales.error) && <p role="alert" className="hospital-error">{inventory.error || sales.error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, path, source }) => (
          <Link key={label} to={path} className="hospital-panel hospital-action">
            <span>{label}</span>
            <strong>{source.loading || source.error ? "—" : value}</strong>
          </Link>
        ))}
      </div>
    </WorkspacePage>
  );
}
