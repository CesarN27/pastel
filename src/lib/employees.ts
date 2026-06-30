import { apiFetch } from "@/lib/api";
import type { Employee } from "@/lib/types";

export async function getEmployees() {
  return apiFetch<Employee[]>("/employees");
}

export async function getEmployee(id: string) {
  return apiFetch<Employee>(`/employees/${id}`);
}
