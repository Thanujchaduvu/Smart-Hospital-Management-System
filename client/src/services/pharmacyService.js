import api from "./api";

export function saveMedicine(id, medicine) {
  return id ? api.put(`/pharmacy/medicines/${id}`, medicine) : api.post("/pharmacy/medicines", medicine);
}

export function recordSale(sale) {
  return api.post("/pharmacy/sales", sale);
}
