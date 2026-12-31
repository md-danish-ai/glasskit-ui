import type { NextRequest, NextResponse } from "next/server";
import type { AuthUser } from "@app-types/auth";

export const SESSION_COOKIE_NAME = "glasskit_session";

const DEMO_USER: AuthUser = {
  id: "user-demo-danish",
  name: "Mohammed Danish",
  email: "danish@gmail.com",
  role: "Admin",
};

const DEMO_PASSWORD = "1234567890";

export function verifyDemoCredentials(email: string, password: string): AuthUser | null {
  if (email.trim().toLowerCase() === DEMO_USER.email && password === DEMO_PASSWORD) {
    return DEMO_USER;
  }
  return null;
}

export function createDemoUser(name: string, email: string): AuthUser {
  const normalizedEmail = email.trim().toLowerCase();
  return {
    id: `user-${Buffer.from(normalizedEmail).toString("base64url").slice(0, 12)}`,
    name: name.trim(),
    email: normalizedEmail,
    role: "Member",
  };
}

export function encodeSessionCookie(user: AuthUser): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
}

export function decodeSessionCookie(value: string | undefined): AuthUser | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(value, "base64url").toString("utf8")
    ) as Partial<AuthUser>;
    if (
      typeof parsed.id === "string" &&
      typeof parsed.name === "string" &&
      typeof parsed.email === "string" &&
      typeof parsed.role === "string"
    ) {
      return {
        id: parsed.id,
        name: parsed.name,
        email: parsed.email,
        role: parsed.role,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function getSessionUser(request: NextRequest): AuthUser | null {
  return decodeSessionCookie(request.cookies.get(SESSION_COOKIE_NAME)?.value);
}

export function setSessionCookie(response: NextResponse, user: AuthUser): void {
  response.cookies.set(SESSION_COOKIE_NAME, encodeSessionCookie(user), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
