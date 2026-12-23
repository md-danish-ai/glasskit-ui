export type GlassConfig = {
  rgb: string; // e.g. "255, 255, 255"
  alpha: number; // 0 to 1
  blur: number; // 0 to 40 (px)
  outlineAlpha: number; // 0 to 1
  radius: number; // 0 to 32 (px)
  shadowEnabled: boolean;
};

export type GlassTone = "light" | "dark";

export type BackdropTheme =
  | "daylight"
  | "tahoe"
  | "vision"
  | "linear"
  | "stripe"
  | "emerald"
  | "amber"
  | "topo"
  | "architect"
  | "obsidian"
  | "sonoma"
  | "sakura"
  | "raycast"
  | "nord"
  | "matcha"
  | "synthwave"
  | "terrazzo"
  | "copper"
  | "oceanic"
  | "prism";

export type GlassPreset = {
  id: string;
  name: string;
  backdropLabel?: string;
  description: string;
  config: GlassConfig;
  backdrop: BackdropTheme;
  swatch: string;
  tone: GlassTone;
};

export type BackdropOption = {
  id: BackdropTheme;
  label: string;
  swatch: string;
  tone: GlassTone;
};
