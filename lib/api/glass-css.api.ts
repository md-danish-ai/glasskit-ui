import { http } from "./http-client";
import type { SaveGlassCssPayload, SaveGlassCssResponse } from "@schemas/glass-css.schema";

export async function saveGlassCss(css: string): Promise<SaveGlassCssResponse> {
  return http.post<SaveGlassCssResponse, SaveGlassCssPayload>("/api/glass-css", { css });
}
