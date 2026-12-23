"use client";

import * as React from "react";
import { SearchIcon, SlidersHorizontalIcon, SparklesIcon, XIcon } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GLASS_PRESETS, type GlassPreset } from "@/components/customizer/glass-presets";

export function AppHeader({
  searchQuery,
  onSearchChange,
  activePresetId,
  onPresetSelect,
  onOpenCustomizer,
}: {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activePresetId: string;
  onPresetSelect: (preset: GlassPreset) => void;
  onOpenCustomizer: () => void;
}) {
  return (
    <header
      data-glass-surface="header"
      className="sticky top-0 z-20 mx-3 mt-3 flex h-14 items-center justify-between gap-3 rounded-2xl border border-white/25 px-3 sm:px-4"
    >
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <SidebarTrigger />
        <div className="relative flex-1 max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 opacity-65" />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search components (dialog, slider, ai...)"
            className="h-9 pl-8 pr-8"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 opacity-65 hover:opacity-100 cursor-pointer"
              aria-label="Clear search"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden sm:block">
          <Select
            value={activePresetId}
            onValueChange={(id) => {
              const found = GLASS_PRESETS.find((p) => p.id === id);
              if (found) onPresetSelect(found);
            }}
          >
            <SelectTrigger size="sm" className="w-[155px]">
              <SparklesIcon className="size-3.5 opacity-80" />
              <SelectValue placeholder="Preset" />
            </SelectTrigger>
            <SelectContent>
              {GLASS_PRESETS.map((preset) => (
                <SelectItem key={preset.id} value={preset.id}>
                  {preset.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button size="sm" onClick={onOpenCustomizer}>
          <SlidersHorizontalIcon className="size-3.5" />
          <span className="hidden sm:inline">Customize Glass</span>
          <span className="sm:hidden">Glass</span>
        </Button>
      </div>
    </header>
  );
}
