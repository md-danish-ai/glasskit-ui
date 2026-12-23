"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  BotIcon,
  ChevronRightIcon,
  CompassIcon,
  DatabaseIcon,
  FormInputIcon,
  LayoutDashboardIcon,
  LayersIcon,
  MessageSquareIcon,
  MousePointerClickIcon,
  PackageIcon,
  SparklesIcon,
  TerminalIcon,
  WrenchIcon,
} from "lucide-react";
import { Badge } from "@ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@ui/collapsible";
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
  SidebarTrigger,
  useSidebar,
} from "@ui/sidebar";
import { cn } from "@lib/utils";
import { NAVIGATION_TREE, getGroupItemCount } from "@config/navigation";
import { SITE_CONFIG } from "@config/site";
import { isNavGroup, type NavIconKey } from "@app-types/navigation";

const ICON_MAP: Record<NavIconKey, React.ComponentType<{ className?: string }>> = {
  dashboard: LayoutDashboardIcon,
  components: PackageIcon,
  actions: MousePointerClickIcon,
  forms: FormInputIcon,
  navigation: CompassIcon,
  overlays: LayersIcon,
  feedback: BellIcon,
  "data-display": DatabaseIcon,
  ai: BotIcon,
  "ai-inputs": TerminalIcon,
  "ai-chat": MessageSquareIcon,
  "ai-tools": WrenchIcon,
};

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") {
    return pathname === "/" || pathname === "/dashboard";
  }
  return pathname === href;
}

export function AppSidebar() {
  const pathname = usePathname();
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div
          className={
            collapsed
              ? "flex flex-col items-center gap-2.5"
              : "flex items-center justify-between gap-2 px-1 py-0.5"
          }
        >
          <Link href="/dashboard" className="flex items-center gap-2.5 min-w-0">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/30 bg-white/20 shadow-sm">
              <SparklesIcon className="size-4" />
            </div>
            {!collapsed && (
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-sm font-semibold tracking-tight truncate">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-[11px] opacity-65 truncate">
                  Glass Theme Template
                </span>
              </div>
            )}
          </Link>
          {!isMobile && (
            <SidebarTrigger
              className={
                collapsed
                  ? "size-9 border border-white/15 bg-white/10 hover:bg-white/20"
                  : undefined
              }
            />
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Template</SidebarGroupLabel>
          <SidebarMenu>
            {NAVIGATION_TREE.map((entry) => {
              if (!isNavGroup(entry)) {
                const Icon = ICON_MAP[entry.icon];
                const active = isRouteActive(pathname, entry.href);
                return (
                  <SidebarMenuItem key={entry.id}>
                    <SidebarMenuButton asChild isActive={active} tooltip={entry.label}>
                      <Link
                        href={entry.href}
                        onClick={() => {
                          if (isMobile) setOpenMobile(false);
                        }}
                      >
                        <Icon className="size-4 shrink-0" />
                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">{entry.label}</span>
                            <Badge
                              variant="secondary"
                              className="px-1.5 py-0 text-[10px] font-mono"
                            >
                              {entry.count}
                            </Badge>
                          </>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              const GroupIcon = ICON_MAP[entry.icon];
              const groupCount = getGroupItemCount(entry.items);
              const hasActiveChild = entry.items.some((item) =>
                isRouteActive(pathname, item.href)
              );

              if (collapsed) {
                return (
                  <SidebarMenuItem key={entry.id}>
                    <SidebarMenuButton
                      asChild
                      isActive={hasActiveChild}
                      tooltip={entry.label}
                    >
                      <Link href={entry.items[0].href}>
                        <GroupIcon className="size-4 shrink-0" />
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              return (
                <Collapsible
                  key={entry.id}
                  defaultOpen={entry.defaultOpen || hasActiveChild}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-all cursor-pointer",
                          "hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-ring outline-none",
                          hasActiveChild && "font-medium"
                        )}
                      >
                        <GroupIcon className="size-4 shrink-0" />
                        <span className="flex-1 truncate">{entry.label}</span>
                        <Badge
                          variant="outline"
                          className="px-1.5 py-0 text-[10px] font-mono opacity-80"
                        >
                          {groupCount}
                        </Badge>
                        <ChevronRightIcon className="size-3.5 shrink-0 opacity-70 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pt-1 pl-4">
                      <ul className="flex flex-col gap-0.5 border-l border-white/20 pl-2">
                        {entry.items.map((child) => {
                          const ChildIcon = ICON_MAP[child.icon];
                          const active = isRouteActive(pathname, child.href);
                          return (
                            <li key={child.id}>
                              <Link
                                href={child.href}
                                onClick={() => {
                                  if (isMobile) setOpenMobile(false);
                                }}
                                className={cn(
                                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                                  "hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-ring outline-none",
                                  active
                                    ? "bg-white/22 font-medium border border-white/25 shadow-xs"
                                    : "opacity-85"
                                )}
                              >
                                <ChildIcon className="size-3.5 shrink-0" />
                                <span className="flex-1 truncate">{child.label}</span>
                                <span className="font-mono text-[10px] opacity-65">
                                  {child.count}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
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
