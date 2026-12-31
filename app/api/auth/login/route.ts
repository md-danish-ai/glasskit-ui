import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@schemas/auth.schema";
import { setSessionCookie, verifyDemoCredentials } from "@lib/auth/session";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Invalid credentials." },
      { status: 400 }
    );
  }

  const user = verifyDemoCredentials(parsed.data.email, parsed.data.password);
  if (!user) {
    return NextResponse.json(
      { message: "Invalid email or password. Use danish@gmail.com / 1234567890." },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ user });
  setSessionCookie(response, user);
  return response;
}
