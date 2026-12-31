"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { SidebarInset, SidebarProvider } from "@ui/sidebar";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@ui/sheet";
import { AppSidebar } from "./app-sidebar";
import { AppHeader } from "./app-header";
import { CommandPalette } from "./command-palette";
import { PageMotion } from "./motion-primitives";
import { AuthSkeleton } from "@components/ui-skeleton/auth-skeleton";
import { DashboardSkeleton } from "@components/ui-skeleton/dashboard-skeleton";
import { GlassCustomizerTool } from "@components/customizer/glass-customizer-tool";
import { useGlassTheme } from "@hooks/use-glass-theme";
import { useAuth } from "@providers/auth-provider";

const AUTH_ROUTES = new Set(["/", "/register"]);

export function ThemeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [commandOpen, setCommandOpen] = React.useState(false);
  const {
    glassConfig,
    backdrop,
    tone,
    activePresetId,
    customizerOpen,
    setCustomizerOpen,
    setGlassConfig,
    setTone,
    applyPreset,
  } = useGlassTheme();

  const isAuthRoute = AUTH_ROUTES.has(pathname);

  React.useEffect(() => {
    if (isLoading) return;
    if (!isAuthRoute && !isAuthenticated) {
      router.replace("/");
    } else if (isAuthRoute && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthRoute, isLoading, isAuthenticated, router]);

  if (isAuthRoute) {
    return (
      <div className="relative min-h-screen w-full">
        <div
          className="glass-backdrop pointer-events-none"
          data-theme={backdrop}
          aria-hidden="true"
        />
        <div className="relative z-10 w-full">
          {isAuthenticated ? (
            <div className="px-3 py-4 sm:px-6 sm:py-5">
              <DashboardSkeleton />
            </div>
          ) : (
            <PageMotion routeKey={pathname}>{children}</PageMotion>
          )}
        </div>
      </div>
    );
  }

  if (isLoading || !isAuthenticated) {
    return (
      <div className="relative min-h-screen w-full">
        <div
          className="glass-backdrop pointer-events-none"
          data-theme={backdrop}
          aria-hidden="true"
        />
        <div className="relative z-10 w-full">
          <AuthSkeleton fields={2} />
        </div>
      </div>
    );
  }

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
        <div className="flex-1 px-3 py-4 sm:px-6 sm:py-5">
          <PageMotion routeKey={pathname} className="w-full">
            {children}
          </PageMotion>
        </div>
      </SidebarInset>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />

      <Sheet open={customizerOpen} onOpenChange={setCustomizerOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md p-0">
          <SheetHeader className="px-5 pt-5 pb-3 border-b border-white/15">
            <SheetTitle>Glass Customizer</SheetTitle>
            <SheetDescription>
              Adjust transparency, blur, color, outline, shadow, and radius in real time.
            </SheetDescription>
          </SheetHeader>
          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4">
            <GlassCustomizerTool
              config={glassConfig}
              backdrop={backdrop}
              tone={tone}
              activePresetId={activePresetId}
              onConfigChange={setGlassConfig}
              onToneChange={setTone}
              onApplyPreset={applyPreset}
            />
          </div>
        </SheetContent>
      </Sheet>
    </SidebarProvider>
  );
}
