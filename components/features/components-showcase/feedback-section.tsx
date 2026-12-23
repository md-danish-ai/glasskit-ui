"use client";

import * as React from "react";
import { AlertCircleIcon, FolderOpenIcon, InfoIcon, Loader2Icon } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@ui/alert";
import { Button } from "@ui/button";
import { Progress } from "@ui/progress";
import { Skeleton } from "@ui/skeleton";
import { Spinner } from "@ui/spinner";
import { EmptyStateCard } from "@ui-cards/empty-state-card";
import { GlassSectionCard } from "@ui-cards/glass-section-card";

export function FeedbackSection() {
  const [progress, setProgress] = React.useState(68);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <GlassSectionCard
        title="Spinners & Custom Glass Loaders"
        description="Official Spinner primitive plus reduced-motion-safe shimmer and pulse loaders."
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs">
              <Spinner />
              <span>Default Spinner</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Loader2Icon className="size-4 animate-spin" />
              <span>Inline Loader</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="glass-pulse-dot size-2.5 rounded-full bg-emerald-500" />
              <span>Live Sync Pulse</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-[11px] opacity-70">Glass Shimmer Bar</div>
            <div className="glass-loader-bar h-3 w-full rounded-full border border-white/20" />
          </div>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Progress Bars"
        description="Determinate interactive progress and subtle indeterminate track."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span>Token Sync Progress</span>
              <span className="font-mono">{progress}%</span>
            </div>
            <Progress value={progress} />
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress((p) => Math.max(0, p - 15))}
              >
                -15%
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setProgress((p) => Math.min(100, p + 15))}
              >
                +15%
              </Button>
            </div>
          </div>
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </GlassSectionCard>

      <GlassSectionCard title="Alerts" description="Contextual glass alert surfaces.">
        <div className="space-y-3">
          <Alert>
            <InfoIcon className="size-4" />
            <AlertTitle>Backdrop Filter Active</AlertTitle>
            <AlertDescription>
              Both -webkit-backdrop-filter and standard backdrop-filter are compiled cleanly.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircleIcon className="size-4" />
            <AlertTitle>Development-Only Write Endpoint</AlertTitle>
            <AlertDescription>
              Saving styles/glass-customizer.css to disk is blocked outside development mode.
            </AlertDescription>
          </Alert>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Toast (Sonner)"
        description="Interactive glass toast notifications covering all common variants."
      >
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => toast.success("Glass CSS saved successfully")}>
            Success
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.info("Switched preset to Daylight Paper")}
          >
            Info
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.warning("High blur may reduce FPS on low-end GPUs")}
          >
            Warning
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => toast.error("Failed to save in production")}
          >
            Error
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() =>
              toast("Preset updated", {
                description: "Daylight Paper tokens applied.",
                action: {
                  label: "Undo",
                  onClick: () => toast.info("Undo clicked"),
                },
              })
            }
          >
            With Action
          </Button>
        </div>
      </GlassSectionCard>

      <div className="md:col-span-2">
        <EmptyStateCard
          icon={<FolderOpenIcon className="size-5" />}
          title="No Custom Presets Yet"
          description="Save your tuned blur, alpha, and radius values to reuse across routes and projects."
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => toast.info("Open Customize Glass to create a preset")}
            >
              Create Preset
            </Button>
          }
        />
      </div>
    </div>
  );
}
