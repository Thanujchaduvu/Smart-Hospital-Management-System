import WorkspacePage from "../../components/common/WorkspacePage";
import DataTable from "../../components/common/DataTable";
import useFetch from "../../hooks/useFetch";

const columns = [
  { key: "medicine_name", title: "Prescribed medicine" },
  { key: "availability", title: "Hospital pharmacy", render: (row) => row.available ? "In stock" : "Not listed in stock" },
];

export default function Pharmacy() {
  const data = useFetch("/patient/pharmacy");
  return (
    <WorkspacePage role="patient" title="Pharmacy Availability">
      <DataTable columns={columns} {...data} empty="No prescribed medicines to check." />
    </WorkspacePage>
  );
}
