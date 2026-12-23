import type { KpiMetric } from "@app-types/charts";

export const DASHBOARD_KPIS: KpiMetric[] = [
  {
    id: "components",
    label: "Official Components",
    value: "61",
    delta: "+13 new",
    trend: "up",
    hint: "Synced with shadcn/ui registry",
  },
  {
    id: "presets",
    label: "Curated Backdrops",
    value: "20",
    delta: "7 light · 13 dark",
    trend: "up",
    hint: "Single source of truth",
  },
  {
    id: "charts",
    label: "Chart Variants",
    value: "14",
    delta: "Recharts v3",
    trend: "up",
    hint: "Live glass token colors",
  },
  {
    id: "blur",
    label: "Active Blur Token",
    value: "12px",
    delta: "GPU frosted",
    trend: "up",
    hint: "Updates live with sliders",
  },
];
