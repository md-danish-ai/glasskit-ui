import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const MASTER_CSS_PATH = path.join(process.cwd(), "styles", "glass-customizer.css");

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Saving styles/glass-customizer.css is only enabled in development mode." },
      { status: 403 }
    );
  }

  let body: { css?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (typeof body.css !== "string" || body.css.trim().length === 0) {
    return NextResponse.json({ error: "CSS string is required." }, { status: 400 });
  }

  if (body.css.length > 100_000) {
    return NextResponse.json({ error: "CSS payload is too large." }, { status: 413 });
  }

  await mkdir(path.dirname(MASTER_CSS_PATH), { recursive: true });
  await writeFile(MASTER_CSS_PATH, body.css, "utf8");

  return NextResponse.json({
    ok: true,
    path: "styles/glass-customizer.css",
    bytes: Buffer.byteLength(body.css, "utf8"),
  });
}
