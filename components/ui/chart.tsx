"use client";

import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "@lib/utils";

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
    color?: string;
  };
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig;
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>["children"];
}) {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-current [&_.recharts-cartesian-grid_line]:stroke-white/15 [&_.recharts-surface]:outline-hidden",
          className
        )}
        style={
          Object.fromEntries(
            Object.entries(config)
              .filter(([, cfg]) => Boolean(cfg.color))
              .map(([key, cfg]) => [`--color-${key}`, cfg.color])
          ) as React.CSSProperties
        }
        {...props}
      >
        <RechartsPrimitive.ResponsiveContainer width="100%" height="100%">
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

type TooltipPayloadItem = {
  name?: string;
  dataKey?: string | number;
  value?: string | number;
  color?: string;
};

function ChartTooltipContent({
  active,
  payload,
  label,
  className,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  className?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div
      data-glass-surface="true"
      className={cn("rounded-lg px-3 py-2 text-xs shadow-lg", className)}
    >
      {label ? <div className="mb-1 font-medium">{label}</div> : null}
      <div className="grid gap-1">
        {payload.map((entry, idx) => (
          <div
            key={String(entry.dataKey ?? idx)}
            className="flex items-center justify-between gap-4"
          >
            <span className="flex items-center gap-1.5 opacity-85">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: entry.color || "currentColor" }}
              />
              {entry.name}
            </span>
            <span className="font-mono font-medium">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export { ChartContainer, ChartTooltip, ChartTooltipContent };
