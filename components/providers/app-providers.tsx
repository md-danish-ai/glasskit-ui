"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { TooltipProvider } from "@ui/tooltip";
import { DirectionProvider } from "@ui/direction";
import { Toaster } from "@ui/sonner";
import { AuthProvider } from "./auth-provider";
import type { BackdropTheme, GlassConfig, GlassPreset, GlassTone } from "@app-types/glass";
import { applyGlassConfigToDocument } from "@components/customizer/glass-css-generator";
import { DEFAULT_PRESET, getBackdropTone } from "@components/customizer/glass-presets";

type GlassThemeContextValue = {
  glassConfig: GlassConfig;
  backdrop: BackdropTheme;
  tone: GlassTone;
  activePresetId: string;
  customizerOpen: boolean;
  setCustomizerOpen: (open: boolean) => void;
  setGlassConfig: (next: GlassConfig) => void;
  setBackdrop: (backdrop: BackdropTheme) => void;
  setTone: (tone: GlassTone) => void;
  applyPreset: (preset: GlassPreset) => void;
  resetTheme: () => void;
};

const GlassThemeContext = React.createContext<GlassThemeContextValue | null>(null);

export function useGlassThemeContext(): GlassThemeContextValue {
  const ctx = React.useContext(GlassThemeContext);
  if (!ctx) {
    throw new Error("useGlassTheme must be used inside AppProviders.");
  }
  return ctx;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
          mutations: {
            retry: 0,
          },
        },
      })
  );
  const [glassConfig, setGlassConfigState] = React.useState<GlassConfig>(DEFAULT_PRESET.config);
  const [backdrop, setBackdropState] = React.useState<BackdropTheme>(DEFAULT_PRESET.backdrop);
  const [tone, setTone] = React.useState<GlassTone>(DEFAULT_PRESET.tone);
  const [activePresetId, setActivePresetId] = React.useState(DEFAULT_PRESET.id);
  const [customizerOpen, setCustomizerOpen] = React.useState(false);

  React.useEffect(() => {
    applyGlassConfigToDocument(glassConfig);
  }, [glassConfig]);

  React.useEffect(() => {
    document.documentElement.classList.toggle("glass-tone-light", tone === "light");
  }, [tone]);

  const setGlassConfig = React.useCallback((next: GlassConfig) => {
    setGlassConfigState(next);
    setActivePresetId("");
  }, []);

  const setBackdrop = React.useCallback((nextBackdrop: BackdropTheme) => {
    setBackdropState(nextBackdrop);
    setTone(getBackdropTone(nextBackdrop));
  }, []);

  const applyPreset = React.useCallback((preset: GlassPreset) => {
    setActivePresetId(preset.id);
    setGlassConfigState(preset.config);
    setBackdropState(preset.backdrop);
    setTone(preset.tone);
  }, []);

  const resetTheme = React.useCallback(() => {
    applyPreset(DEFAULT_PRESET);
  }, [applyPreset]);

  const value = React.useMemo<GlassThemeContextValue>(
    () => ({
      glassConfig,
      backdrop,
      tone,
      activePresetId,
      customizerOpen,
      setCustomizerOpen,
      setGlassConfig,
      setBackdrop,
      setTone,
      applyPreset,
      resetTheme,
    }),
    [
      glassConfig,
      backdrop,
      tone,
      activePresetId,
      customizerOpen,
      setGlassConfig,
      setBackdrop,
      applyPreset,
      resetTheme,
    ]
  );

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <GlassThemeContext.Provider value={value}>
            <AuthProvider>
              <DirectionProvider dir="ltr">
                <TooltipProvider delayDuration={0}>
                  {children}
                  <Toaster position="bottom-right" />
                </TooltipProvider>
              </DirectionProvider>
            </AuthProvider>
          </GlassThemeContext.Provider>
        </LazyMotion>
      </MotionConfig>
    </QueryClientProvider>
  );
}
