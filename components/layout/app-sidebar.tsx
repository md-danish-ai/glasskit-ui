"use client";

import * as React from "react";
import {
  BellIcon,
  BotIcon,
  CompassIcon,
  DatabaseIcon,
  FormInputIcon,
  LayersIcon,
  LayoutGridIcon,
  MousePointerClickIcon,
  SparklesIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

export type ShowcaseCategory =
  | "all"
  | "actions"
  | "forms"
  | "navigation"
  | "overlays"
  | "feedback"
  | "data"
  | "ai";

export const SHOWCASE_CATEGORIES: {
  id: ShowcaseCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  count: number;
}[] = [
  { id: "all", label: "All Components", icon: LayoutGridIcon, count: 44 },
  { id: "actions", label: "Actions", icon: MousePointerClickIcon, count: 4 },
  { id: "forms", label: "Forms", icon: FormInputIcon, count: 11 },
  { id: "navigation", label: "Navigation", icon: CompassIcon, count: 6 },
  { id: "overlays", label: "Overlays", icon: LayersIcon, count: 8 },
  { id: "feedback", label: "Feedback", icon: BellIcon, count: 5 },
  { id: "data", label: "Data", icon: DatabaseIcon, count: 7 },
  { id: "ai", label: "AI Components", icon: BotIcon, count: 3 },
];

export function AppSidebar({
  activeCategory,
  onCategoryChange,
}: {
  activeCategory: ShowcaseCategory;
  onCategoryChange: (category: ShowcaseCategory) => void;
}) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2.5 px-1 py-1">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/30 bg-white/20 shadow-sm">
            <SparklesIcon className="size-4" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-sm font-semibold tracking-tight truncate">
                glasskit-ui
              </span>
              <span className="text-[11px] opacity-65 truncate">
                css.glass workbench
              </span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Categories</SidebarGroupLabel>
          <SidebarMenu>
            {SHOWCASE_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <SidebarMenuItem key={category.id}>
                  <SidebarMenuButton
                    isActive={isActive}
                    tooltip={category.label}
                    onClick={() => {
                      onCategoryChange(category.id);
                      if (isMobile) setOpenMobile(false);
                    }}
                  >
                    <Icon className="size-4 shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate">{category.label}</span>
                        <Badge
                          variant="secondary"
                          className="px-1.5 py-0 text-[10px] font-mono"
                        >
                          {category.count}
                        </Badge>
                      </>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        {!collapsed && (
          <div className="rounded-lg border border-white/20 bg-white/10 p-3 text-xs">
            <div className="font-medium mb-0.5">Single Theme File</div>
            <p className="text-[11px] opacity-70 font-mono truncate">
              styles/glass-customizer.css
            </p>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
