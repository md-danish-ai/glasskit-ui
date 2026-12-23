import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { saveGlassCssSchema } from "@schemas/glass-css.schema";

const MASTER_CSS_PATH = path.join(process.cwd(), "styles", "glass-customizer.css");

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Saving styles/glass-customizer.css is only enabled in development mode." },
      { status: 403 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (
    typeof body === "object" &&
    body !== null &&
    "css" in body &&
    typeof (body as { css?: unknown }).css === "string" &&
    (body as { css: string }).css.length > 100_000
  ) {
    return NextResponse.json({ error: "CSS payload is too large." }, { status: 413 });
  }

  const parsed = saveGlassCssSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "CSS string is required." },
      { status: 400 }
    );
  }

  await mkdir(path.dirname(MASTER_CSS_PATH), { recursive: true });
  await writeFile(MASTER_CSS_PATH, parsed.data.css, "utf8");

  return NextResponse.json({
    ok: true,
    path: "styles/glass-customizer.css",
    bytes: Buffer.byteLength(parsed.data.css, "utf8"),
  });
}
