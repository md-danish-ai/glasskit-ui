import type { BackdropTheme, GlassConfig } from "./glass-css-generator";

export type GlassPreset = {
  id: string;
  name: string;
  backdropLabel?: string;
  description: string;
  config: GlassConfig;
  backdrop: BackdropTheme;
  swatch: string;
  tone: "light" | "dark";
};

export type BackdropOption = {
  id: BackdropTheme;
  label: string;
  swatch: string;
  tone: "light" | "dark";
};

/**
 * Single source of truth for presets and backdrop scenes.
 * Index 0 is automatically used as the default/reset theme across the app.
 */
export const GLASS_PRESETS: GlassPreset[] = [
  {
    id: "contour-rings",
    name: "Contour Rings",
    backdropLabel: "Contour",
    description: "Ocean-slate frosted glass over topo rings",
    tone: "dark",
    backdrop: "topo",
    swatch: "repeating-radial-gradient(circle at 30% 35%, #5eead4 0px, #07131a 4px, #07131a 8px)",
    config: {
      rgb: "204, 251, 241",
      alpha: 0.14,
      blur: 14,
      outlineAlpha: 0.28,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "daylight-paper",
    name: "Daylight Paper",
    backdropLabel: "Daylight",
    description: "Bright frosted white over soft pastel skies",
    tone: "light",
    backdrop: "daylight",
    swatch: "linear-gradient(135deg, #7dd3fc, #c4b5fd, #f9a8d4)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.56,
      blur: 12,
      outlineAlpha: 0.68,
      radius: 14,
      shadowEnabled: true,
    },
  },
  {
    id: "alpine-dawn",
    name: "Alpine Dawn",
    description: "Airy glacier sky with soft morning mist",
    tone: "light",
    backdrop: "tahoe",
    swatch: "linear-gradient(155deg, #ffffff, #bae6fd, #ddd6fe, #fee2e2)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.48,
      blur: 16,
      outlineAlpha: 0.62,
      radius: 18,
      shadowEnabled: true,
    },
  },
  {
    id: "spatial-mist",
    name: "Spatial Mist",
    description: "Warm-silver studio glass with depth rings",
    tone: "light",
    backdrop: "vision",
    swatch: "linear-gradient(135deg, #eef1f5, #bae6fd, #e9d5ff)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.52,
      blur: 18,
      outlineAlpha: 0.66,
      radius: 20,
      shadowEnabled: true,
    },
  },
  {
    id: "linear-void",
    name: "Linear Void",
    description: "Carbon surface with crisp indigo horizon rim",
    tone: "dark",
    backdrop: "linear",
    swatch: "linear-gradient(135deg, #08090a, #5e6ad2, #08090a)",
    config: {
      rgb: "24, 24, 30",
      alpha: 0.46,
      blur: 14,
      outlineAlpha: 0.16,
      radius: 12,
      shadowEnabled: true,
    },
  },
  {
    id: "stripe-flow",
    name: "Stripe Flow",
    description: "Vibrant silk wave mesh behind frosted cards",
    tone: "dark",
    backdrop: "stripe",
    swatch: "linear-gradient(135deg, #ff7379, #a960ee, #50c8ff)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.16,
      blur: 18,
      outlineAlpha: 0.3,
      radius: 18,
      shadowEnabled: true,
    },
  },
  {
    id: "jade-glass",
    name: "Jade Glass",
    description: "Deep emerald tint with glowing teal caustics",
    tone: "dark",
    backdrop: "emerald",
    swatch: "linear-gradient(135deg, #04100d, #10b981, #2dd4bf)",
    config: {
      rgb: "167, 243, 208",
      alpha: 0.14,
      blur: 16,
      outlineAlpha: 0.28,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "molten-amber",
    name: "Molten Amber",
    description: "Luxury dark studio with warm honey rim glow",
    tone: "dark",
    backdrop: "amber",
    swatch: "linear-gradient(135deg, #0d0a07, #f59e0b, #b45309)",
    config: {
      rgb: "254, 243, 199",
      alpha: 0.12,
      blur: 16,
      outlineAlpha: 0.26,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "blueprint-grid",
    name: "Blueprint Grid",
    description: "Drafting grid blurred under crisp frosted glass",
    tone: "dark",
    backdrop: "architect",
    swatch:
      "radial-gradient(circle at 75% 20%, rgba(56, 189, 248, 0.55), transparent 60%), linear-gradient(135deg, #0b1220, #1e293b)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.14,
      blur: 14,
      outlineAlpha: 0.28,
      radius: 14,
      shadowEnabled: true,
    },
  },
  {
    id: "obsidian-smoke",
    name: "Obsidian",
    description: "Deep obsidian tint with subtle luminous edge",
    tone: "dark",
    backdrop: "obsidian",
    swatch: "linear-gradient(135deg, #0f172a, #3b82f6, #14b8a6)",
    config: {
      rgb: "15, 23, 42",
      alpha: 0.48,
      blur: 18,
      outlineAlpha: 0.22,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "sonoma-dusk",
    name: "Sonoma Dusk",
    description: "Teal-blue twilight ridge with warm rose horizon",
    tone: "dark",
    backdrop: "sonoma",
    swatch: "linear-gradient(145deg, #0b1120, #2dd4bf, #f472b6)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.14,
      blur: 16,
      outlineAlpha: 0.28,
      radius: 18,
      shadowEnabled: true,
    },
  },
  {
    id: "sakura-paper",
    name: "Sakura Paper",
    description: "Soft blush washi paper with warm peach mist",
    tone: "light",
    backdrop: "sakura",
    swatch: "linear-gradient(135deg, #fdf4f5, #fbb6ce, #fed7aa)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.56,
      blur: 14,
      outlineAlpha: 0.65,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "raycast-glow",
    name: "Raycast Glow",
    description: "Charcoal surface lit by crisp crimson & violet",
    tone: "dark",
    backdrop: "raycast",
    swatch: "linear-gradient(135deg, #0b0b0f, #ff6363, #a855f7)",
    config: {
      rgb: "24, 18, 28",
      alpha: 0.46,
      blur: 16,
      outlineAlpha: 0.24,
      radius: 14,
      shadowEnabled: true,
    },
  },
  {
    id: "nordic-ice",
    name: "Nordic Ice",
    description: "Minimal frost-blue alabaster polar light",
    tone: "light",
    backdrop: "nord",
    swatch: "linear-gradient(145deg, #eceff4, #88c0d0, #81a1c1)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.54,
      blur: 16,
      outlineAlpha: 0.68,
      radius: 14,
      shadowEnabled: true,
    },
  },
  {
    id: "matcha-studio",
    name: "Matcha Studio",
    description: "Serene Kyoto sage-ivory botanical glass",
    tone: "light",
    backdrop: "matcha",
    swatch: "linear-gradient(135deg, #f3f5ec, #a3c686, #84a98c)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.52,
      blur: 14,
      outlineAlpha: 0.64,
      radius: 18,
      shadowEnabled: true,
    },
  },
  {
    id: "miami-horizon",
    name: "Miami Horizon",
    description: "Retro-modern coral sun over indigo grid lines",
    tone: "dark",
    backdrop: "synthwave",
    swatch: "linear-gradient(135deg, #0e0720, #ec4899, #fb923c)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.14,
      blur: 16,
      outlineAlpha: 0.28,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "editorial-dots",
    name: "Editorial Dots",
    description: "Warm Swiss ivory canvas with offset dot matrix",
    tone: "light",
    backdrop: "terrazzo",
    swatch: "linear-gradient(135deg, #f8f5ef, #fbbf24, #94a3b8)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.58,
      blur: 12,
      outlineAlpha: 0.7,
      radius: 12,
      shadowEnabled: true,
    },
  },
  {
    id: "brushed-rose",
    name: "Brushed Rose",
    description: "Sculpted rose-copper sheen over deep plum",
    tone: "dark",
    backdrop: "copper",
    swatch: "conic-gradient(from 220deg, #160e12, #f4ae96, #be706c, #160e12)",
    config: {
      rgb: "255, 236, 228",
      alpha: 0.12,
      blur: 16,
      outlineAlpha: 0.26,
      radius: 18,
      shadowEnabled: true,
    },
  },
  {
    id: "deep-trench",
    name: "Deep Trench",
    description: "Abyssal ocean sonar arcs with cyan light rays",
    tone: "dark",
    backdrop: "oceanic",
    swatch: "repeating-radial-gradient(circle at 75% 80%, #38bdf8 0px, #020c1b 5px, #020c1b 10px)",
    config: {
      rgb: "186, 230, 253",
      alpha: 0.12,
      blur: 16,
      outlineAlpha: 0.26,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "refraction-prism",
    name: "Refraction Prism",
    description: "Diamond-angled optical beams scattering light",
    tone: "dark",
    backdrop: "prism",
    swatch: "linear-gradient(125deg, #090b14, #60a5fa, #c4b5fd, #fde047)",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.14,
      blur: 18,
      outlineAlpha: 0.3,
      radius: 18,
      shadowEnabled: true,
    },
  },
];

export const DEFAULT_PRESET: GlassPreset = GLASS_PRESETS[0];

export const BACKDROP_OPTIONS: BackdropOption[] = GLASS_PRESETS.filter(
  (preset, index, list) => list.findIndex((item) => item.backdrop === preset.backdrop) === index
).map((preset) => ({
  id: preset.backdrop,
  label: preset.backdropLabel ?? preset.name,
  swatch: preset.swatch,
  tone: preset.tone,
}));

export function getBackdropTone(backdrop: BackdropTheme): "light" | "dark" {
  return BACKDROP_OPTIONS.find((option) => option.id === backdrop)?.tone ?? "dark";
}
