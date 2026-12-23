import type { BackdropTheme, GlassConfig } from "./glass-css-generator";

export type GlassPreset = {
  id: string;
  name: string;
  description: string;
  config: GlassConfig;
  backdrop: BackdropTheme;
  tone: "light" | "dark";
};

export const GLASS_PRESETS: GlassPreset[] = [
  {
    id: "frosted-light",
    name: "Frosted Light",
    description: "Airy white frosting with crisp specular border",
    tone: "light",
    backdrop: "mesh",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.18,
      blur: 14,
      outlineAlpha: 0.32,
      radius: 16,
      shadowEnabled: true,
    },
  },
  {
    id: "smoked-dark",
    name: "Smoked Dark",
    description: "Deep obsidian tint with subtle luminous edge",
    tone: "dark",
    backdrop: "obsidian",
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
    id: "aurora",
    name: "Aurora",
    description: "Cool cyan-tinted glass over teal & indigo gradients",
    tone: "light",
    backdrop: "aurora",
    config: {
      rgb: "186, 230, 253",
      alpha: 0.18,
      blur: 16,
      outlineAlpha: 0.35,
      radius: 20,
      shadowEnabled: true,
    },
  },
  {
    id: "sunset-quartz",
    name: "Sunset Quartz",
    description: "Warm rose-amber glass for vibrant dashboards",
    tone: "light",
    backdrop: "sunset",
    config: {
      rgb: "255, 228, 230",
      alpha: 0.16,
      blur: 16,
      outlineAlpha: 0.34,
      radius: 22,
      shadowEnabled: true,
    },
  },
  {
    id: "daylight-paper",
    name: "Daylight Paper",
    description: "Bright frosted white over soft pastel skies",
    tone: "light",
    backdrop: "daylight",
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
    id: "ultra-clear",
    name: "Ultra Clear",
    description: "Minimal tint with crisp hairline rim",
    tone: "light",
    backdrop: "mesh",
    config: {
      rgb: "255, 255, 255",
      alpha: 0.08,
      blur: 8,
      outlineAlpha: 0.42,
      radius: 12,
      shadowEnabled: false,
    },
  },
];

export const BACKDROP_OPTIONS: { id: BackdropTheme; label: string; swatch: string }[] = [
  {
    id: "mesh",
    label: "Cosmic Mesh",
    swatch: "linear-gradient(135deg, #38bdf8, #a855f7, #ec4899)",
  },
  {
    id: "aurora",
    label: "Aurora",
    swatch: "linear-gradient(135deg, #2dd4bf, #6366f1, #8b5cf6)",
  },
  {
    id: "sunset",
    label: "Sunset",
    swatch: "linear-gradient(135deg, #fb923c, #f43f5e, #a855f7)",
  },
  {
    id: "daylight",
    label: "Daylight",
    swatch: "linear-gradient(135deg, #7dd3fc, #c4b5fd, #f9a8d4)",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    swatch: "linear-gradient(135deg, #0f172a, #3b82f6, #14b8a6)",
  },
];
