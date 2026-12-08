import { useParams } from "react-router-dom";
import DataTable from "../../components/common/DataTable";
import WorkspacePage from "../../components/common/WorkspacePage";
import useFetch from "../../hooks/useFetch";

const columns = [
  { key: "appointment_date", title: "Visit date", render: (row) => row.appointment_date.slice(0, 10) },
  { key: "reason", title: "Reason" },
  { key: "status", title: "Status" },
];

export default function MedicalHistory() {
  const { id } = useParams();
  const data = useFetch(`/doctor/patients/${encodeURIComponent(id)}/history`);
  return (
    <WorkspacePage role="doctor" title="Patient Visit History">
      <DataTable columns={columns} {...data} empty="No visits were found for this patient." />
    </WorkspacePage>
  );
}
