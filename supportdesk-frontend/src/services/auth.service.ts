import type { AuthUser, LoginResponse } from "../types/auth";
import { apiFetch } from "./api";

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function createAgentRequest(
  token: string,
  data: { name: string; email: string; password: string }
): Promise<{ user: AuthUser }> {
  return apiFetch<{ user: AuthUser }>(
    "/users/agents",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
    token
  );
}
