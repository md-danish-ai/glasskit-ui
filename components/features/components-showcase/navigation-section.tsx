"use client";

import * as React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@ui/breadcrumb";
import { Button } from "@ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ui/command";
import { DirectionProvider } from "@ui/direction";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@ui/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/tabs";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { ALL_NAV_LEAVES } from "@config/navigation";

export function NavigationSection() {
  const [dir, setDir] = React.useState<"ltr" | "rtl">("ltr");

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <GlassSectionCard title="Tabs" description="Glass pill switcher for content panels.">
        <Tabs defaultValue="tokens">
          <TabsList>
            <TabsTrigger value="tokens">Tokens</TabsTrigger>
            <TabsTrigger value="surfaces">Surfaces</TabsTrigger>
            <TabsTrigger value="exports">Exports</TabsTrigger>
          </TabsList>
          <TabsContent value="tokens" className="pt-3 text-xs opacity-80">
            All blur, opacity, tint, outline, and radius variables live in one CSS file.
          </TabsContent>
          <TabsContent value="surfaces" className="pt-3 text-xs opacity-80">
            Every Radix overlay and shadcn/ui primitive reads --glass-bg automatically.
          </TabsContent>
          <TabsContent value="exports" className="pt-3 text-xs opacity-80">
            Copy tokens or export the full stylesheet with preserved backdrop-filter order.
          </TabsContent>
        </Tabs>
      </GlassSectionCard>

      <GlassSectionCard
        title="Breadcrumb & Pagination"
        description="Hierarchical path & paging controls."
      >
        <div className="space-y-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/components/actions">Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Navigation</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Menubar & Navigation Menu"
        description="Desktop-grade menus with frosted popovers."
      >
        <div className="space-y-4">
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>Theme</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Daylight Paper</MenubarItem>
                <MenubarItem>Alpine Dawn</MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Export CSS</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Toggle Sidebar</MenubarItem>
                <MenubarItem>Command Palette</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Explore</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-64 gap-2 p-2 text-xs">
                    <NavigationMenuLink
                      href="/dashboard"
                      className="rounded-md p-2 hover:bg-white/15"
                    >
                      <div className="font-medium">Dashboard</div>
                      <p className="opacity-70">14 Recharts glass visualizations</p>
                    </NavigationMenuLink>
                    <NavigationMenuLink
                      href="/ai/chat"
                      className="rounded-md p-2 hover:bg-white/15"
                    >
                      <div className="font-medium">AI Components</div>
                      <p className="opacity-70">Inputs, Chat, Tool Calling</p>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Direction & Command"
        description="RTL provider toggle and embedded command list."
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={dir === "ltr" ? "default" : "outline"}
              onClick={() => setDir("ltr")}
            >
              LTR
            </Button>
            <Button
              size="sm"
              variant={dir === "rtl" ? "default" : "outline"}
              onClick={() => setDir("rtl")}
            >
              RTL
            </Button>
            <DirectionProvider dir={dir}>
              <div
                dir={dir}
                className="flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs"
              >
                Active direction: <span className="font-mono uppercase">{dir}</span>
              </div>
            </DirectionProvider>
          </div>

          <Command className="rounded-lg border">
            <CommandInput placeholder="Quick filter routes..." />
            <CommandList className="max-h-36">
              <CommandEmpty>No matching route.</CommandEmpty>
              <CommandGroup heading="Template Routes">
                {ALL_NAV_LEAVES.slice(0, 5).map((item) => (
                  <CommandItem key={item.id}>
                    <span className="flex-1">{item.label}</span>
                    <span className="font-mono text-[10px] opacity-60">{item.href}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </div>
      </GlassSectionCard>
    </div>
  );
}
