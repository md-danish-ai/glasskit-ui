"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Funnel,
  FunnelChart,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  Treemap,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { ChartCard } from "@ui-cards/chart-card";
import { Skeleton } from "@ui/skeleton";
import { ScrollReveal } from "@components/shared/motion-primitives";
import {
  CATEGORY_SHARE_DATA,
  FUNNEL_ADOPTION_DATA,
  MONTHLY_TRAFFIC_DATA,
  RADAR_CAPABILITY_DATA,
  RADIAL_PROGRESS_DATA,
  SCATTER_LATENCY_DATA,
  TREEMAP_COMPONENTS_DATA,
} from "@data/charts";

const TOOLTIP_STYLE: React.CSSProperties = {
  background: "rgba(15, 23, 42, 0.86)",
  border: "1px solid rgba(255, 255, 255, 0.25)",
  borderRadius: "10px",
  color: "#f8fafc",
  fontSize: "12px",
};

const emptySubscribe = () => () => {};

function ChartFrame({ children }: { children: React.ReactNode }) {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <Skeleton className="h-60 w-full rounded-lg" />;
  }

  return (
    <ScrollReveal className="h-60 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </ScrollReveal>
  );
}

export function ChartsGrid() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ChartCard title="Area Chart" description="Monthly glass theme views" badge="Area">
        <ChartFrame>
          <AreaChart data={MONTHLY_TRAFFIC_DATA}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area
              type="monotone"
              dataKey="views"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.32}
              strokeWidth={2}
            />
          </AreaChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Stacked Area Chart"
        description="Views, saves, and CSS exports layered"
        badge="Stacked Area"
      >
        <ChartFrame>
          <AreaChart data={MONTHLY_TRAFFIC_DATA}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Area
              type="monotone"
              dataKey="views"
              stackId="1"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.35}
            />
            <Area
              type="monotone"
              dataKey="saves"
              stackId="1"
              stroke="var(--chart-2)"
              fill="var(--chart-2)"
              fillOpacity={0.4}
            />
            <Area
              type="monotone"
              dataKey="exports"
              stackId="1"
              stroke="var(--chart-3)"
              fill="var(--chart-3)"
              fillOpacity={0.45}
            />
          </AreaChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard title="Grouped Bar Chart" description="Side-by-side views vs saves" badge="Bar">
        <ChartFrame>
          <BarChart data={MONTHLY_TRAFFIC_DATA}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Bar dataKey="views" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="saves" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Stacked Bar Chart"
        description="Combined monthly interaction volume"
        badge="Stacked Bar"
      >
        <ChartFrame>
          <BarChart data={MONTHLY_TRAFFIC_DATA}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Bar dataKey="views" stackId="a" fill="var(--chart-1)" />
            <Bar dataKey="saves" stackId="a" fill="var(--chart-2)" />
            <Bar dataKey="exports" stackId="a" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Horizontal Bar Chart"
        description="Component count distribution by category"
        badge="Horizontal"
      >
        <ChartFrame>
          <BarChart data={CATEGORY_SHARE_DATA} layout="vertical" margin={{ left: 16 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis type="number" fontSize={12} />
            <YAxis type="category" dataKey="name" width={92} fontSize={11} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="value" radius={[0, 6, 6, 0]}>
              {CATEGORY_SHARE_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Multi-Line Chart"
        description="Growth trends across key actions"
        badge="Line"
      >
        <ChartFrame>
          <LineChart data={MONTHLY_TRAFFIC_DATA}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Line
              type="monotone"
              dataKey="views"
              stroke="var(--chart-1)"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="saves"
              stroke="var(--chart-2)"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="exports"
              stroke="var(--chart-3)"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Composed Chart"
        description="Area, Bar, and Line combined in one view"
        badge="Composed"
      >
        <ChartFrame>
          <ComposedChart data={MONTHLY_TRAFFIC_DATA}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis fontSize={12} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Area
              type="monotone"
              dataKey="views"
              fill="var(--chart-1)"
              fillOpacity={0.25}
              stroke="var(--chart-1)"
            />
            <Bar dataKey="saves" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
            <Line type="monotone" dataKey="exports" stroke="var(--chart-4)" strokeWidth={2.5} />
          </ComposedChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard title="Pie Chart" description="Installed shadcn/ui component share" badge="Pie">
        <ChartFrame>
          <PieChart>
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Pie data={CATEGORY_SHARE_DATA} dataKey="value" nameKey="name" outerRadius={82}>
              {CATEGORY_SHARE_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Donut Chart"
        description="Surface distribution with hollow center"
        badge="Donut"
      >
        <ChartFrame>
          <PieChart>
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Pie
              data={CATEGORY_SHARE_DATA}
              dataKey="value"
              nameKey="name"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={4}
            >
              {CATEGORY_SHARE_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Radar Chart"
        description="glasskit-ui vs flat baseline metrics"
        badge="Radar"
      >
        <ChartFrame>
          <RadarChart data={RADAR_CAPABILITY_DATA}>
            <PolarGrid strokeOpacity={0.25} />
            <PolarAngleAxis dataKey="metric" fontSize={11} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Radar
              name="GlassKit"
              dataKey="glass"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.35}
            />
            <Radar
              name="Baseline"
              dataKey="baseline"
              stroke="var(--chart-4)"
              fill="var(--chart-4)"
              fillOpacity={0.22}
            />
          </RadarChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard title="Radial Bar Chart" description="Readiness score by layer" badge="Radial">
        <ChartFrame>
          <RadialBarChart
            innerRadius="28%"
            outerRadius="92%"
            data={RADIAL_PROGRESS_DATA}
            startAngle={180}
            endAngle={-180}
          >
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <RadialBar dataKey="value" cornerRadius={8} />
          </RadialBarChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Scatter Chart"
        description="Blur radius (px) vs frame rate (FPS)"
        badge="Scatter"
      >
        <ChartFrame>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis type="number" dataKey="blurPx" name="Blur" unit="px" fontSize={12} />
            <YAxis
              type="number"
              dataKey="fps"
              name="FPS"
              unit=""
              domain={[85, 125]}
              fontSize={12}
            />
            <ZAxis type="number" dataKey="alpha" range={[80, 260]} />
            <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter name="Presets" data={SCATTER_LATENCY_DATA} fill="var(--chart-3)" />
          </ScatterChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard
        title="Funnel Chart"
        description="Developer workbench conversion funnel"
        badge="Funnel"
      >
        <ChartFrame>
          <FunnelChart>
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Funnel dataKey="value" data={FUNNEL_ADOPTION_DATA} isAnimationActive={false}>
              <LabelList
                position="right"
                fill="currentColor"
                stroke="none"
                dataKey="name"
                fontSize={11}
              />
            </Funnel>
          </FunnelChart>
        </ChartFrame>
      </ChartCard>

      <ChartCard title="Treemap" description="Component footprint by category" badge="Treemap">
        <ChartFrame>
          <Treemap
            data={TREEMAP_COMPONENTS_DATA}
            dataKey="size"
            stroke="rgba(255,255,255,0.45)"
            fill="var(--chart-2)"
            isAnimationActive={false}
          >
            <Tooltip contentStyle={TOOLTIP_STYLE} />
          </Treemap>
        </ChartFrame>
      </ChartCard>
    </div>
  );
}
