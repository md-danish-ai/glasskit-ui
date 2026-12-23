import type { SaveGlassCssResponse } from "@schemas/glass-css.schema";

export async function saveGlassCss(css: string): Promise<SaveGlassCssResponse> {
  const response = await fetch("/api/glass-css", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ css }),
  });

  const payload: (Partial<SaveGlassCssResponse> & { error?: string }) | null = await response
    .json()
    .catch(() => null);

  if (!response.ok || !payload?.ok) {
    throw new Error(payload?.error ?? "Could not save stylesheet.");
  }

  return {
    ok: true,
    path: payload.path ?? "styles/glass-customizer.css",
    bytes: typeof payload.bytes === "number" ? payload.bytes : 0,
  };
}
