import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@lib/auth/session";

export async function GET(request: NextRequest) {
  const user = getSessionUser(request);
  return NextResponse.json({ user });
}
