"use client";

import * as React from "react";
import { fetchSession, loginRequest, logoutRequest, registerRequest } from "@api/auth.api";
import type { AuthUser } from "@app-types/auth";
import type { LoginFormValues, RegisterFormValues } from "@schemas/auth.schema";

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginFormValues) => Promise<AuthUser>;
  register: (payload: RegisterFormValues) => Promise<AuthUser>;
  logout: () => Promise<void>;
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;

    fetchSession()
      .then((res) => {
        if (active) setUser(res.user);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = React.useCallback(async (payload: LoginFormValues) => {
    const res = await loginRequest(payload);
    setUser(res.user);
    return res.user;
  }, []);

  const register = React.useCallback(async (payload: RegisterFormValues) => {
    const res = await registerRequest(payload);
    setUser(res.user);
    return res.user;
  }, []);

  const logout = React.useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
    }
  }, []);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return ctx;
}
