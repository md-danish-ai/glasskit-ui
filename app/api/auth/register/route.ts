import { NextRequest, NextResponse } from "next/server";
import { registerSchema } from "@schemas/auth.schema";
import { createDemoUser, setSessionCookie } from "@lib/auth/session";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? "Invalid registration details." },
      { status: 400 }
    );
  }

  const user = createDemoUser(parsed.data.name, parsed.data.email);
  const response = NextResponse.json({ user }, { status: 201 });
  setSessionCookie(response, user);
  return response;
}
