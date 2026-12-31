import { http } from "./http-client";
import type { AuthMutationResponse, AuthSessionResponse } from "@app-types";
import type { LoginFormValues, RegisterFormValues } from "@schemas";

export async function fetchSession(): Promise<AuthSessionResponse> {
  return http.get<AuthSessionResponse>("/api/auth/session");
}

export async function loginRequest(payload: LoginFormValues): Promise<AuthMutationResponse> {
  return http.post<AuthMutationResponse>("/api/auth/login", payload);
}

export async function registerRequest(payload: RegisterFormValues): Promise<AuthMutationResponse> {
  return http.post<AuthMutationResponse>("/api/auth/register", payload);
}

export async function logoutRequest(): Promise<{ ok: boolean }> {
  return http.post<{ ok: boolean }>("/api/auth/logout");
}
