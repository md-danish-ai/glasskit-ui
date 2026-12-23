import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@ui/card";
import { Badge } from "@ui/badge";
import { cn } from "@lib/utils";
import type { KpiMetric } from "@app-types/charts";

export function KpiCard({ metric, className }: { metric: KpiMetric; className?: string }) {
  const isUp = metric.trend === "up";
  const TrendIcon = isUp ? TrendingUpIcon : TrendingDownIcon;

  return (
    <Card className={cn("gap-2", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1">
        <CardTitle className="text-xs font-medium uppercase tracking-wider opacity-75">
          {metric.label}
        </CardTitle>
        <Badge variant="secondary" className="gap-1 px-2 py-0 text-[10px] font-mono">
          <TrendIcon className="size-3" />
          {metric.delta}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-1">
        <div className="text-2xl font-semibold tracking-tight">{metric.value}</div>
        <p className="text-xs opacity-65">{metric.hint}</p>
      </CardContent>
    </Card>
  );
}
