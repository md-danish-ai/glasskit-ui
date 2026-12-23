export type KpiMetric = {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  hint: string;
};

export type MonthlyTrafficPoint = {
  month: string;
  views: number;
  saves: number;
  exports: number;
};

export type CategorySharePoint = {
  name: string;
  value: number;
  fill: string;
};

export type RadarCapabilityPoint = {
  metric: string;
  glass: number;
  baseline: number;
};

export type ScatterLatencyPoint = {
  name: string;
  blurPx: number;
  fps: number;
  alpha: number;
};

export type FunnelStagePoint = {
  name: string;
  value: number;
  fill: string;
};

export type TreemapNode = {
  name: string;
  size: number;
};

export type ComponentUsageRow = {
  id: string;
  component: string;
  category: string;
  surface: string;
  status: "Active" | "Synced" | "Beta";
  renders: string;
};
