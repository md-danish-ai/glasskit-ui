"use client";

import { SearchIcon, SlidersHorizontalIcon } from "lucide-react";
import { SidebarTrigger } from "@ui/sidebar";
import { Button } from "@ui/button";
import { Kbd } from "@ui/kbd";
import { ThemePresetSelect } from "./theme-preset-select";
import { useGlassTheme } from "@hooks/use-glass-theme";

export function AppHeader({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { activePresetId, applyPreset, setCustomizerOpen } = useGlassTheme();

  return (
    <div className="sticky top-0 z-20 px-3 pt-3">
      <header
        data-glass-surface="header"
        className="flex h-14 items-center justify-between gap-3 rounded-2xl border border-white/25 px-3 sm:px-4"
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <SidebarTrigger className="md:hidden" />
          <button
            type="button"
            onClick={onOpenCommand}
            className="flex h-9 w-full max-w-sm items-center gap-2 rounded-lg border border-border/60 bg-white/10 px-3 text-left text-xs opacity-80 transition-colors hover:bg-white/20 hover:opacity-100 cursor-pointer"
            aria-label="Open command search"
          >
            <SearchIcon className="size-3.5 shrink-0" />
            <span className="flex-1 truncate">Search dashboard, components, AI...</span>
            <Kbd className="hidden sm:inline-flex text-[10px]">Ctrl K</Kbd>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <ThemePresetSelect
              value={activePresetId}
              onSelect={applyPreset}
              size="sm"
              className="w-[215px]"
            />
          </div>

          <Button size="sm" onClick={() => setCustomizerOpen(true)}>
            <SlidersHorizontalIcon className="size-3.5" />
            <span className="hidden sm:inline">Customize Glass</span>
            <span className="sm:hidden">Glass</span>
          </Button>
        </div>
      </header>
    </div>
  );
}
