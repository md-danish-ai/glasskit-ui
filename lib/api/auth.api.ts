import { http } from "@api/http-client";
import type { AuthMutationResponse, AuthSessionResponse } from "@app-types/auth";
import type { LoginFormValues, RegisterFormValues } from "@schemas/auth.schema";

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
