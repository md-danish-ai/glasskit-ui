"use client";

import * as React from "react";
import { SidebarInset, SidebarProvider } from "@ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@ui/sheet";
import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";
import { CommandPalette } from "./command-palette";
import { GlassCustomizerTool } from "@components/customizer/glass-customizer-tool";
import { useGlassTheme } from "@hooks/use-glass-theme";

export function ThemeShell({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = React.useState(false);
  const {
    glassConfig,
    backdrop,
    tone,
    customizerOpen,
    setCustomizerOpen,
    setGlassConfig,
    setBackdrop,
    setTone,
    applyPreset,
  } = useGlassTheme();

  return (
    <SidebarProvider defaultOpen>
      <div
        className="glass-backdrop pointer-events-none"
        data-theme={backdrop}
        aria-hidden="true"
      />

      <AppSidebar />

      <SidebarInset>
        <AppHeader onOpenCommand={() => setCommandOpen(true)} />
        <div className="flex-1 px-3 py-5 sm:px-6 sm:py-6 glass-animate-in">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </div>
      </SidebarInset>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />

      <Sheet open={customizerOpen} onOpenChange={setCustomizerOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          <SheetHeader className="px-5 pt-5 pb-3 border-b border-white/15">
            <SheetTitle>Glass Customizer (css.glass)</SheetTitle>
            <SheetDescription>
              Adjust transparency, blur, color, outline, shadow, and radius in real time.
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4">
            <GlassCustomizerTool
              config={glassConfig}
              backdrop={backdrop}
              tone={tone}
              onConfigChange={setGlassConfig}
              onBackdropChange={setBackdrop}
              onToneChange={setTone}
              onApplyPreset={applyPreset}
            />
          </div>
        </SheetContent>
      </Sheet>
    </SidebarProvider>
  );
}
