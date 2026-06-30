import { apiFetch } from "@/lib/api";
import type { LoginResponse } from "@/lib/types";

export async function login(email: string, password: string) {
  return apiFetch<LoginResponse>("/auth/login", {
    authenticated: false,
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}
