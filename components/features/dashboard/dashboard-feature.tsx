"use client";

import { SlidersHorizontalIcon } from "lucide-react";
import { Button } from "@ui/button";
import { Badge } from "@ui/badge";
import { KpiCard } from "@ui-cards/kpi-card";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { PageHeader } from "@components/shared/page-header";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@components/shared/motion-primitives";
import { MagneticButton, SpotlightSurface } from "@components/shared/advanced-motion";
import { GLASS_PRESETS } from "@components/customizer/glass-presets";
import { useGlassTheme } from "@hooks/use-glass-theme";
import { DASHBOARD_KPIS } from "@data/dashboard";
import { ChartsGrid } from "./charts-grid";
import { UsageTableCard } from "./usage-table-card";

export function DashboardFeature() {
  const { glassConfig, activePresetId, applyPreset, setCustomizerOpen } = useGlassTheme();

  const liveKpis = DASHBOARD_KPIS.map((metric) =>
    metric.id === "blur" ? { ...metric, value: `${glassConfig.blur}px` } : metric
  );

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Dashboard"
        badge="14 Chart Types"
        description="Production glassmorphism theme template overview with live KPI cards and every major Recharts visualization synced to your glass tokens."
        action={
          <MagneticButton>
            <Button onClick={() => setCustomizerOpen(true)}>
              <SlidersHorizontalIcon className="size-4" />
              Customize Glass
            </Button>
          </MagneticButton>
        }
      />

      <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {liveKpis.map((metric) => (
          <StaggerItem key={metric.id}>
            <SpotlightSurface className="rounded-(--glass-radius)">
              <KpiCard metric={metric} />
            </SpotlightSurface>
          </StaggerItem>
        ))}
      </StaggerGrid>

      <ScrollReveal>
        <GlassSectionCard
          title="Quick Theme Switcher"
          description="All 20 presets & backdrops update every chart, card, overlay, and AI primitive live."
          action={
            <Badge variant="outline" className="font-mono text-[10px]">
              alpha {glassConfig.alpha.toFixed(2)} · r{glassConfig.radius}px
            </Badge>
          }
        >
          <div className="flex flex-wrap gap-2">
            {GLASS_PRESETS.map((preset) => (
              <Button
                key={preset.id}
                variant={activePresetId === preset.id ? "default" : "outline"}
                size="sm"
                onClick={() => applyPreset(preset)}
              >
                {preset.name}
              </Button>
            ))}
          </div>
        </GlassSectionCard>
      </ScrollReveal>

      <ChartsGrid />

      <ScrollReveal>
        <UsageTableCard />
      </ScrollReveal>
    </div>
  );
}
