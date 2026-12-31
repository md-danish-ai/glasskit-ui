"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchSession, loginRequest, logoutRequest, registerRequest } from "@api";
import type { LoginFormValues, RegisterFormValues } from "@schemas";

export const authKeys = {
  all: ["auth"] as const,
  session: () => [...authKeys.all, "session"] as const,
};

export function useSessionQuery() {
  return useQuery({
    queryKey: authKeys.session(),
    queryFn: fetchSession,
    staleTime: 60_000,
    retry: 0,
  });
}

export function useLoginMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [...authKeys.all, "login"],
    mutationFn: (payload: LoginFormValues) => loginRequest(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.session(), { user: data.user });
    },
  });
}

export function useRegisterMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [...authKeys.all, "register"],
    mutationFn: (payload: RegisterFormValues) => registerRequest(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(authKeys.session(), { user: data.user });
    },
  });
}

export function useLogoutMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [...authKeys.all, "logout"],
    mutationFn: logoutRequest,
    onSettled: () => {
      queryClient.setQueryData(authKeys.session(), { user: null });
    },
  });
}
