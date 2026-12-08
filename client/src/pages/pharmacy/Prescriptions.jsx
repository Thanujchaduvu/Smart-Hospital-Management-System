import useFetch from "../../hooks/useFetch";
import DataTable from "../../components/common/DataTable";
import WorkspacePage from "../../components/common/WorkspacePage";

const columns = [
  { key: "patient_name", title: "Patient" },
  { key: "medicine_name", title: "Medicine" },
  { key: "dosage", title: "Dosage" },
  { key: "frequency", title: "Frequency" },
  { key: "duration", title: "Duration" },
];

export default function Prescriptions() {
  const data = useFetch("/pharmacy/prescriptions");
  return (
    <WorkspacePage role="pharmacy" title="Pharmacy Prescriptions">
      <DataTable columns={columns} {...data} empty="No prescriptions have been recorded." />
    </WorkspacePage>
  );
}
