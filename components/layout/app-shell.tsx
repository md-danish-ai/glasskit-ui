"use client";

import * as React from "react";
import { SidebarInset, SidebarProvider } from "@ui/sidebar";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@ui/sheet";
import { AppSidebar, type ShowcaseCategory } from "./app-sidebar";
import { AppHeader } from "./app-header";
import {
  type BackdropTheme,
  type GlassConfig,
  applyGlassConfigToDocument,
} from "@components/customizer/glass-css-generator";
import {
  DEFAULT_PRESET,
  type GlassPreset,
  getBackdropTone,
} from "@components/customizer/glass-presets";
import { GlassCustomizerTool } from "@components/customizer/glass-customizer-tool";
import { ComponentRegistry } from "@components/showcase/component-registry";

export function AppShell() {
  const [activeCategory, setActiveCategory] = React.useState<ShowcaseCategory>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [customizerOpen, setCustomizerOpen] = React.useState(false);

  const [glassConfig, setGlassConfig] = React.useState<GlassConfig>(DEFAULT_PRESET.config);
  const [backdrop, setBackdrop] = React.useState<BackdropTheme>(DEFAULT_PRESET.backdrop);
  const [tone, setTone] = React.useState<"light" | "dark">(DEFAULT_PRESET.tone);
  const [activePresetId, setActivePresetId] = React.useState(DEFAULT_PRESET.id);

  React.useEffect(() => {
    applyGlassConfigToDocument(glassConfig);
  }, [glassConfig]);

  React.useEffect(() => {
    document.documentElement.classList.toggle("glass-tone-light", tone === "light");
  }, [tone]);

  const handleBackdropChange = (nextBackdrop: BackdropTheme) => {
    setBackdrop(nextBackdrop);
    setTone(getBackdropTone(nextBackdrop));
  };

  const handleApplyPreset = (preset: GlassPreset) => {
    setActivePresetId(preset.id);
    setGlassConfig(preset.config);
    setBackdrop(preset.backdrop);
    setTone(preset.tone);
  };

  return (
    <SidebarProvider defaultOpen>
      {/* Rich mesh/gradient backdrop so backdrop-filter blur shows clearly */}
      <div className="glass-backdrop" data-theme={backdrop} aria-hidden="true" />

      <AppSidebar
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      />

      <SidebarInset>
        <AppHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activePresetId={activePresetId}
          onPresetSelect={handleApplyPreset}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <div className="flex-1 px-3 py-5 sm:px-5 sm:py-6">
          <ComponentRegistry
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            glassConfig={glassConfig}
            onOpenCustomizer={() => setCustomizerOpen(true)}
            onApplyPreset={handleApplyPreset}
          />
        </div>
      </SidebarInset>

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
              onConfigChange={(next) => {
                setGlassConfig(next);
                setActivePresetId("");
              }}
              onBackdropChange={handleBackdropChange}
              onToneChange={setTone}
              onApplyPreset={handleApplyPreset}
            />
          </div>
        </SheetContent>
      </Sheet>
    </SidebarProvider>
  );
}
