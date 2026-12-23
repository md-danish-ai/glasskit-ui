import type {
  CategorySharePoint,
  FunnelStagePoint,
  MonthlyTrafficPoint,
  RadarCapabilityPoint,
  ScatterLatencyPoint,
  TreemapNode,
} from "@app-types/charts";

export const MONTHLY_TRAFFIC_DATA: MonthlyTrafficPoint[] = [
  { month: "Jan", views: 420, saves: 185, exports: 92 },
  { month: "Feb", views: 540, saves: 240, exports: 128 },
  { month: "Mar", views: 495, saves: 215, exports: 118 },
  { month: "Apr", views: 680, saves: 310, exports: 174 },
  { month: "May", views: 790, saves: 365, exports: 212 },
  { month: "Jun", views: 920, saves: 428, exports: 256 },
];

export const CATEGORY_SHARE_DATA: CategorySharePoint[] = [
  { name: "Forms", value: 15, fill: "var(--chart-1)" },
  { name: "Overlays", value: 9, fill: "var(--chart-2)" },
  { name: "Data Display", value: 9, fill: "var(--chart-3)" },
  { name: "AI Primitives", value: 13, fill: "var(--chart-4)" },
  { name: "Actions & Nav", value: 15, fill: "var(--chart-5)" },
];

export const RADAR_CAPABILITY_DATA: RadarCapabilityPoint[] = [
  { metric: "Blur Clarity", glass: 94, baseline: 62 },
  { metric: "Contrast", glass: 88, baseline: 79 },
  { metric: "A11y", glass: 92, baseline: 74 },
  { metric: "Performance", glass: 90, baseline: 84 },
  { metric: "Theming", glass: 98, baseline: 58 },
  { metric: "Responsiveness", glass: 95, baseline: 82 },
];

export const RADIAL_PROGRESS_DATA: CategorySharePoint[] = [
  { name: "Tokens", value: 100, fill: "var(--chart-1)" },
  { name: "Primitives", value: 96, fill: "var(--chart-2)" },
  { name: "AI Suite", value: 88, fill: "var(--chart-3)" },
  { name: "Forms", value: 94, fill: "var(--chart-4)" },
];

export const SCATTER_LATENCY_DATA: ScatterLatencyPoint[] = [
  { name: "Ultra Clear", blurPx: 8, fps: 120, alpha: 0.08 },
  { name: "Daylight Paper", blurPx: 12, fps: 118, alpha: 0.56 },
  { name: "Blueprint Grid", blurPx: 14, fps: 115, alpha: 0.14 },
  { name: "Alpine Dawn", blurPx: 16, fps: 112, alpha: 0.48 },
  { name: "Spatial Mist", blurPx: 18, fps: 109, alpha: 0.52 },
  { name: "Stripe Flow", blurPx: 18, fps: 108, alpha: 0.16 },
  { name: "Obsidian", blurPx: 18, fps: 110, alpha: 0.48 },
  { name: "Heavy Frost", blurPx: 28, fps: 94, alpha: 0.28 },
];

export const FUNNEL_ADOPTION_DATA: FunnelStagePoint[] = [
  { name: "Visited Demo", value: 4200, fill: "var(--chart-1)" },
  { name: "Opened Customizer", value: 2680, fill: "var(--chart-2)" },
  { name: "Switched Preset", value: 1940, fill: "var(--chart-3)" },
  { name: "Copied CSS", value: 1120, fill: "var(--chart-4)" },
  { name: "Exported File", value: 640, fill: "var(--chart-5)" },
];

export const TREEMAP_COMPONENTS_DATA: TreemapNode[] = [
  { name: "Forms", size: 1500 },
  { name: "AI Components", size: 1300 },
  { name: "Overlays", size: 900 },
  { name: "Data Display", size: 900 },
  { name: "Navigation", size: 700 },
  { name: "Feedback", size: 700 },
  { name: "Actions", size: 600 },
];
