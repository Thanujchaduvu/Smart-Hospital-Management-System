import useFetch from "../../hooks/useFetch";
import DataTable from "../../components/common/DataTable";
import DownloadLabReport from "../../components/common/DownloadLabReport";
import WorkspacePage from "../../components/common/WorkspacePage";

const columns = [
  { key: "test_name", title: "Test" },
  { key: "patient_name", title: "Patient" },
  { key: "result", title: "Result" },
  { key: "remarks", title: "Remarks" },
  { key: "file", title: "Attachment", render: (row) => row.has_pdf && <DownloadLabReport id={row.id} /> },
];

export default function Reports() {
  const data = useFetch("/laboratory/reports");
  return (
    <WorkspacePage role="laboratory" title="Laboratory Reports">
      <DataTable columns={columns} {...data} empty="No laboratory reports have been filed." />
    </WorkspacePage>
  );
}
