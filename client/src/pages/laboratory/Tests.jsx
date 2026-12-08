import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import DataTable from "../../components/common/DataTable";
import WorkspacePage from "../../components/common/WorkspacePage";

const columns = [
  { key: "test_name", title: "Test" },
  { key: "patient_name", title: "Patient" },
  { key: "doctor_name", title: "Doctor" },
  { key: "status", title: "Status" },
  { key: "report", title: "Report", render: (row) => (
    !["completed", "cancelled"].includes(row.status.toLowerCase()) &&
    <Link className="hospital-link" to={`/laboratory/upload-report?test=${row.id}`}>Add report</Link>
  ) },
];

export default function Tests() {
  const data = useFetch("/laboratory/tests");
  return (
    <WorkspacePage role="laboratory" title="Laboratory Tests">
      <DataTable columns={columns} {...data} empty="No laboratory tests have been requested." />
    </WorkspacePage>
  );
}
