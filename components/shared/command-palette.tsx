"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { SparklesIcon } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@ui/command";
import { ALL_NAV_LEAVES } from "@config/navigation";
import { GLASS_PRESETS } from "@components/customizer/glass-presets";
import { useGlassTheme } from "@hooks/use-glass-theme";
import { useKeyboardShortcut } from "@hooks/use-keyboard-shortcut";

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { applyPreset, setCustomizerOpen } = useGlassTheme();

  const toggle = React.useCallback(() => {
    onOpenChange(!open);
  }, [open, onOpenChange]);

  useKeyboardShortcut("k", toggle);

  const navigate = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search glasskit-ui"
      description="Jump to any page, component category, AI section, or glass preset."
    >
      <CommandInput placeholder="Search dashboard, overlays, forms, ai, presets..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages & Categories">
          {ALL_NAV_LEAVES.map((item) => (
            <CommandItem
              key={item.id}
              value={`${item.label} ${item.description}`}
              onSelect={() => navigate(item.href)}
            >
              <span className="flex-1">{item.label}</span>
              <span className="font-mono text-[10px] opacity-60">{item.href}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Glass Presets & Backdrops">
          {GLASS_PRESETS.map((preset) => (
            <CommandItem
              key={preset.id}
              value={`${preset.name} ${preset.description} ${preset.backdrop}`}
              onSelect={() => {
                applyPreset(preset);
                onOpenChange(false);
              }}
            >
              <SparklesIcon className="size-3.5 opacity-75" />
              <span className="flex-1">{preset.name}</span>
              <span className="font-mono text-[10px] opacity-60 capitalize">{preset.tone}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Workbench">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              setCustomizerOpen(true);
            }}
          >
            Open Glass Customizer
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
