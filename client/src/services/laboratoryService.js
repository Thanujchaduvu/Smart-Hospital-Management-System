import api from "./api";

export function saveLabReport(form) {
  return api.post("/laboratory/reports", form);
}

export async function downloadLabReport(id) {
  const { data } = await api.get(`/laboratory/reports/${id}/file`, { responseType: "blob" });
  const url = URL.createObjectURL(data);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "lab-report.pdf";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
