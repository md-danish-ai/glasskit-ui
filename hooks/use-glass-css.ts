"use client";

import { useMutation } from "@tanstack/react-query";
import { saveGlassCss } from "@api/glass-css.api";

export const glassCssKeys = {
  all: ["glass-css"] as const,
};

export function useSaveGlassCssMutation() {
  return useMutation({
    mutationKey: [...glassCssKeys.all, "save"],
    mutationFn: (css: string) => saveGlassCss(css),
  });
}
