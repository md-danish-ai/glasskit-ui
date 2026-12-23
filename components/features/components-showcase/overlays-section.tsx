"use client";

import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui/alert-dialog";
import { Button } from "@ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@ui/hover-card";
import { Input } from "@ui/input";
import { Label } from "@ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@ui/popover";
import { ScrollArea } from "@ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui/tooltip";
import { GlassSectionCard } from "@ui-cards/glass-section-card";

export function OverlaysSection() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <GlassSectionCard
        title="Dialog Variants"
        description="Basic modal, form modal, and scrollable large modal with real frosted blur."
      >
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Basic Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Glass Modal Dialog</DialogTitle>
                <DialogDescription>
                  Escape closes, focus stays trapped, and backdrop-filter keeps content crisp.
                </DialogDescription>
              </DialogHeader>
              <p className="text-sm opacity-80">
                Every overlay surface reads from styles/glass-customizer.css automatically.
              </p>
              <DialogFooter>
                <Button onClick={() => toast.success("Dialog action confirmed")}>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Form Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Save Custom Preset</DialogTitle>
                <DialogDescription>Give your active token config a name.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-3 py-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="dialog-preset-name">Preset Name</Label>
                  <Input id="dialog-preset-name" placeholder="Frosted Morning" />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => toast.success("Preset draft saved")}>Save Draft</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Scrollable Dialog</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Token Changelog</DialogTitle>
                <DialogDescription>Scroll inside a frosted modal container.</DialogDescription>
              </DialogHeader>
              <ScrollArea className="h-52 pr-3 text-xs space-y-3">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div key={index} className="border-b border-white/15 py-2 last:border-0">
                    <div className="font-medium">Token revision v1.{index}</div>
                    <p className="opacity-70">
                      Synchronized -webkit-backdrop-filter order and overlay surface contrast.
                    </p>
                  </div>
                ))}
              </ScrollArea>
            </DialogContent>
          </Dialog>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Alert Dialog"
        description="Accessible destructive confirmation requiring explicit user choice."
      >
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Reset All Tokens</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset glass tokens to Daylight Paper?</AlertDialogTitle>
              <AlertDialogDescription>
                This restores default blur, alpha, outline opacity, and border radius values.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => toast.info("Confirmed reset action")}>
                Reset Now
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </GlassSectionCard>

      <GlassSectionCard
        title="Sheets (4 Sides)"
        description="Slide-in glass panels from left, right, top, or bottom."
      >
        <div className="flex flex-wrap gap-2">
          {(["left", "right", "top", "bottom"] as const).map((side) => (
            <Sheet key={side}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="capitalize">
                  {side} Sheet
                </Button>
              </SheetTrigger>
              <SheetContent side={side}>
                <SheetHeader>
                  <SheetTitle className="capitalize">{side} Sheet Panel</SheetTitle>
                  <SheetDescription>
                    Keyboard dismissible slide-over with frosted glass layering.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          ))}
        </div>
      </GlassSectionCard>

      <GlassSectionCard title="Drawer" description="Touch-friendly bottom drawer powered by vaul.">
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Open Drawer</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Quick Glass Actions</DrawerTitle>
              <DrawerDescription>Drag down or press Escape to close.</DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">Close Drawer</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </GlassSectionCard>

      <GlassSectionCard
        title="Popover, Hover Card & Tooltip"
        description="Lightweight contextual overlays with crisp frosted readability."
      >
        <div className="flex flex-wrap gap-2.5">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Open Popover</Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 text-xs space-y-1.5">
              <div className="font-semibold">Glass Popover</div>
              <p className="opacity-75">
                Reads denser overlay alpha so labels stay legible on light and dark backdrops.
              </p>
            </PopoverContent>
          </Popover>

          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="secondary">Hover Card</Button>
            </HoverCardTrigger>
            <HoverCardContent className="text-xs space-y-1">
              <div className="font-semibold">glasskit-ui</div>
              <p className="opacity-75">61 shadcn/ui components · 20 curated backdrop scenes.</p>
            </HoverCardContent>
          </HoverCard>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost">Hover Tooltip</Button>
            </TooltipTrigger>
            <TooltipContent>Frosted accessible tooltip</TooltipContent>
          </Tooltip>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Dropdown Menu & Context Menu"
        description="Action menus triggered by click or right-click."
      >
        <div className="flex flex-wrap items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Dropdown Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Theme Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => toast.info("Copied CSS tokens")}>
                Copy CSS Tokens
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast.info("Switched to Daylight")}>
                Daylight Paper
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <ContextMenu>
            <ContextMenuTrigger className="flex h-10 items-center rounded-lg border border-dashed border-white/30 bg-white/10 px-4 text-xs">
              Right-click here
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem onClick={() => toast.success("Inspect Surface")}>
                Inspect Surface
              </ContextMenuItem>
              <ContextMenuItem onClick={() => toast.success("Duplicate Preset")}>
                Duplicate Preset
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </div>
      </GlassSectionCard>
    </div>
  );
}
