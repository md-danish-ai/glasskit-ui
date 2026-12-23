import { z } from "zod";

export const saveGlassCssSchema = z.object({
  css: z
    .string()
    .trim()
    .min(1, "CSS string is required.")
    .max(100_000, "CSS payload is too large."),
});

export type SaveGlassCssPayload = z.infer<typeof saveGlassCssSchema>;

export type SaveGlassCssResponse = {
  ok: boolean;
  path: string;
  bytes: number;
};
