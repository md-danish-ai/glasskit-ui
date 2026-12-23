"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ui/select";
import { GLASS_PRESETS, type GlassPreset } from "@components/customizer/glass-presets";

export function ThemePresetSelect({
  id,
  value,
  onSelect,
  size = "default",
  className,
}: {
  id?: string;
  value: string;
  onSelect: (preset: GlassPreset) => void;
  size?: "sm" | "default";
  className?: string;
}) {
  return (
    <Select
      value={value}
      onValueChange={(nextId) => {
        const selected = GLASS_PRESETS.find((preset) => preset.id === nextId);
        if (selected) onSelect(selected);
      }}
    >
      <SelectTrigger id={id} size={size} className={className}>
        <SelectValue placeholder="Custom theme" />
      </SelectTrigger>
      <SelectContent>
        {GLASS_PRESETS.map((preset) => (
          <SelectItem key={preset.id} value={preset.id}>
            <span className="flex items-center gap-2">
              <span
                className="size-3.5 shrink-0 rounded-full border border-white/50 shadow-xs"
                style={{ background: preset.swatch }}
              />
              <span>{preset.name}</span>
              <span className="ml-1 font-mono text-[10px] opacity-60 capitalize">
                {preset.tone}
              </span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
