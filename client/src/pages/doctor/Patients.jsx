import { Link } from "react-router-dom";
import DataTable from "../../components/common/DataTable";
import WorkspacePage from "../../components/common/WorkspacePage";
import useFetch from "../../hooks/useFetch";

const columns = [
  { key: "name", title: "Patient" },
  { key: "email", title: "Email" },
  { key: "history", title: "Visit history", render: (row) => (
    <Link className="hospital-link" to={`/doctor/patients/${row.id}`}>View visits</Link>
  ) },
];

export default function Patients() {
  const data = useFetch("/doctor/patients");
  return (
    <WorkspacePage role="doctor" title="My Patients">
      <DataTable columns={columns} {...data} empty="Patients appear here once an appointment is booked." />
    </WorkspacePage>
  );
}
