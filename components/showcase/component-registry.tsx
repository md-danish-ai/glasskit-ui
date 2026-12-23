"use client";

import * as React from "react";
import {
  AlertCircleIcon,
  BoldIcon,
  ChevronRightIcon,
  ItalicIcon,
  PlusIcon,
  RocketIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  UnderlineIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import type { ShowcaseCategory } from "@/components/layout/app-sidebar";
import type { GlassConfig } from "@/components/customizer/glass-css-generator";
import { GLASS_PRESETS, type GlassPreset } from "@/components/customizer/glass-presets";
import { AIComponentsSection } from "./ai-components-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
} from "@/components/ui/alert-dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const CHART_DATA = [
  { month: "Jan", glass: 186, blur: 80 },
  { month: "Feb", glass: 248, blur: 130 },
  { month: "Mar", glass: 237, blur: 120 },
  { month: "Apr", glass: 312, blur: 190 },
  { month: "May", glass: 289, blur: 165 },
  { month: "Jun", glass: 364, blur: 215 },
];

const CHART_CONFIG: ChartConfig = {
  glass: { label: "Glass Views", color: "#38bdf8" },
  blur: { label: "Preset Saves", color: "#c084fc" },
};

const INVOICES = [
  { id: "GLS-101", surface: "Sidebar Shell", blur: "14px", alpha: "0.20", status: "Synced" },
  { id: "GLS-102", surface: "Sticky Header", blur: "18px", alpha: "0.28", status: "Synced" },
  { id: "GLS-103", surface: "Dialog Overlay", blur: "20px", alpha: "0.34", status: "Synced" },
  { id: "GLS-104", surface: "AI Prompt Bar", blur: "14px", alpha: "0.20", status: "Live" },
];

type SectionDef = {
  id: Exclude<ShowcaseCategory, "all">;
  title: string;
  subtitle: string;
  keywords: string[];
  render: () => React.ReactNode;
};

export function ComponentRegistry({
  activeCategory,
  searchQuery,
  glassConfig,
  onOpenCustomizer,
  onApplyPreset,
}: {
  activeCategory: ShowcaseCategory;
  searchQuery: string;
  glassConfig: GlassConfig;
  onOpenCustomizer: () => void;
  onApplyPreset: (preset: GlassPreset) => void;
}) {
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const [progress, setProgress] = React.useState(68);
  const [sliderVal, setSliderVal] = React.useState([62]);
  const [otp, setOtp] = React.useState("482910");
  const [commandValue, setCommandValue] = React.useState("__none__");
  const [collapsibleOpen, setCollapsibleOpen] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) setDate(new Date());
    });
    return () => {
      active = false;
    };
  }, []);

  const sections: SectionDef[] = [
    {
      id: "actions",
      title: "Actions & Controls",
      subtitle: "Buttons, badges, toggles, and keyboard shortcuts",
      keywords: ["button", "badge", "toggle", "toggle group", "kbd", "actions"],
      render: () => (
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Buttons</CardTitle>
              <CardDescription>All variants share your live glass radius</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2.5">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
              <Button size="icon" variant="outline" aria-label="Add">
                <PlusIcon />
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Badges, Toggles & Kbd</CardTitle>
              <CardDescription>Compact interactive controls and shortcut chips</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Frosted</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Alert</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Toggle aria-label="Toggle bold" variant="outline">
                  <BoldIcon className="size-4" />
                </Toggle>
                <ToggleGroup type="multiple" variant="outline">
                  <ToggleGroupItem value="bold" aria-label="Bold">
                    <BoldIcon className="size-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="italic" aria-label="Italic">
                    <ItalicIcon className="size-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="underline" aria-label="Underline">
                    <UnderlineIcon className="size-4" />
                  </ToggleGroupItem>
                </ToggleGroup>
                <div className="flex items-center gap-1 text-xs opacity-80">
                  <Kbd>Ctrl</Kbd>
                  <span>+</span>
                  <Kbd>B</Kbd>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "forms",
      title: "Forms & Inputs",
      subtitle: "Translucent inputs, selects, sliders, switches, OTP, and calendar",
      keywords: [
        "form",
        "input",
        "textarea",
        "select",
        "checkbox",
        "radio",
        "switch",
        "slider",
        "otp",
        "calendar",
        "label",
      ],
      render: () => (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Text Fields</CardTitle>
              <CardDescription>Inputs, textareas, and select triggers</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3.5">
              <div className="grid gap-1.5">
                <Label htmlFor="demo-name">Theme Name</Label>
                <Input id="demo-name" placeholder="Aurora Frosted v2" />
              </div>
              <div className="grid gap-1.5">
                <Label>Backdrop Style</Label>
                <Select defaultValue="mesh">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose backdrop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mesh">Cosmic Mesh</SelectItem>
                    <SelectItem value="aurora">Aurora</SelectItem>
                    <SelectItem value="sunset">Sunset</SelectItem>
                    <SelectItem value="obsidian">Obsidian</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="demo-notes">CSS Notes</Label>
                <Textarea id="demo-notes" placeholder="Add token documentation..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Selection & Range</CardTitle>
              <CardDescription>Checkboxes, radio groups, switches, and sliders</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <div className="flex items-center space-x-2">
                <Checkbox id="sync-radius" defaultChecked />
                <Label htmlFor="sync-radius">Sync global shadcn --radius</Label>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="auto-save">Dev Auto-Save</Label>
                <Switch id="auto-save" defaultChecked />
              </div>

              <RadioGroup defaultValue="frosted" className="grid gap-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="frosted" id="r1" />
                  <Label htmlFor="r1">Frosted Glass</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="smoked" id="r2" />
                  <Label htmlFor="r2">Smoked Dark</Label>
                </div>
              </RadioGroup>

              <div className="grid gap-2">
                <div className="flex items-center justify-between text-xs">
                  <Label>Blur Intensity Preview</Label>
                  <span className="font-mono">{sliderVal[0]}%</span>
                </div>
                <Slider
                  value={sliderVal}
                  onValueChange={setSliderVal}
                  max={100}
                  step={1}
                />
              </div>

              <div className="grid gap-2">
                <Label className="text-xs">Verification Code (Input OTP)</Label>
                <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 xl:col-span-1 flex items-center justify-center">
            <CardContent className="pt-2">
              {date ? (
                <Calendar
                  mode="single"
                  selected={date}
                  today={date}
                  onSelect={setDate}
                  className="rounded-md"
                />
              ) : (
                <div className="flex h-[280px] w-[260px] items-center justify-center rounded-md">
                  <Skeleton className="h-[250px] w-[240px]" />
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "navigation",
      title: "Navigation",
      subtitle: "Tabs, breadcrumbs, menubar, navigation menu, pagination, and command",
      keywords: [
        "navigation",
        "tabs",
        "breadcrumb",
        "menubar",
        "pagination",
        "command",
        "menu",
      ],
      render: () => (
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Tabs & Breadcrumbs</CardTitle>
              <CardDescription>Frosted navigation containers</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Lab</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Components</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Glass</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <Tabs defaultValue="tokens" className="w-full">
                <TabsList>
                  <TabsTrigger value="tokens">Tokens</TabsTrigger>
                  <TabsTrigger value="surfaces">Surfaces</TabsTrigger>
                  <TabsTrigger value="export">Export</TabsTrigger>
                </TabsList>
                <TabsContent value="tokens" className="pt-3 text-sm opacity-85">
                  All tokens live in <code className="font-mono text-xs">styles/glass-customizer.css</code>.
                </TabsContent>
                <TabsContent value="surfaces" className="pt-3 text-sm opacity-85">
                  Cards, Sidebars, Headers, Dialogs, and AI bubbles update live.
                </TabsContent>
                <TabsContent value="export" className="pt-3 text-sm opacity-85">
                  Copy, download, or write directly to disk in development mode.
                </TabsContent>
              </Tabs>

              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Menubar, NavMenu & Command</CardTitle>
              <CardDescription>Quick command search and nested menus</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Menubar>
                  <MenubarMenu>
                    <MenubarTrigger>File</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem onClick={onOpenCustomizer}>
                        Customize Glass <MenubarShortcut>⌘G</MenubarShortcut>
                      </MenubarItem>
                      <MenubarSeparator />
                      <MenubarItem onClick={() => toast.success("Export triggered")}>
                        Export CSS
                      </MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                  <MenubarMenu>
                    <MenubarTrigger>View</MenubarTrigger>
                    <MenubarContent>
                      <MenubarItem>Compact Density</MenubarItem>
                      <MenubarItem>Full Grid</MenubarItem>
                    </MenubarContent>
                  </MenubarMenu>
                </Menubar>

                <NavigationMenu>
                  <NavigationMenuList>
                    <NavigationMenuItem>
                      <NavigationMenuTrigger>Docs</NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid w-56 gap-1">
                          <NavigationMenuLink href="#actions">
                            <div className="font-medium">Actions</div>
                            <span className="text-xs opacity-70">Buttons & toggles</span>
                          </NavigationMenuLink>
                          <NavigationMenuLink href="#ai">
                            <div className="font-medium">AI Elements</div>
                            <span className="text-xs opacity-70">Chat & tool calls</span>
                          </NavigationMenuLink>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  </NavigationMenuList>
                </NavigationMenu>
              </div>

              <Command
                className="max-h-48"
                value={commandValue}
                onValueChange={setCommandValue}
              >
                <CommandInput placeholder="Filter presets or actions..." />
                <CommandList>
                  <CommandEmpty>No matching command.</CommandEmpty>
                  <CommandGroup heading="Presets">
                    {GLASS_PRESETS.slice(0, 3).map((preset) => (
                      <CommandItem
                        key={preset.id}
                        onSelect={() => onApplyPreset(preset)}
                      >
                        <SparklesIcon className="size-3.5" />
                        <span>Apply {preset.name}</span>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "overlays",
      title: "Overlays & Floating Surfaces",
      subtitle: "Dialog, AlertDialog, Sheet, Drawer, Popover, Tooltip, HoverCard, Dropdown & ContextMenu",
      keywords: [
        "overlay",
        "dialog",
        "alert dialog",
        "sheet",
        "drawer",
        "popover",
        "tooltip",
        "hover card",
        "dropdown",
        "context menu",
      ],
      render: () => (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Interactive Floating Surfaces</CardTitle>
            <CardDescription>
              Every overlay inherits increased glass density and deeper backdrop blur automatically.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Glass Dialog Surface</DialogTitle>
                  <DialogDescription>
                    Move sliders in the customizer to see this modal update simultaneously.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-2 text-sm opacity-85">
                  Current blur: <span className="font-mono">{glassConfig.blur}px</span> ·
                  Alpha: <span className="font-mono">{glassConfig.alpha}</span>
                </div>
                <DialogFooter>
                  <Button onClick={() => toast.success("Dialog action confirmed")}>
                    Confirm
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">Alert Dialog</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Overwrite master stylesheet?</AlertDialogTitle>
                  <AlertDialogDescription>
                    In development mode, saving writes directly to styles/glass-customizer.css.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Open Sheet</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Floating Glass Sheet</SheetTitle>
                  <SheetDescription>
                    Detach-style inset sheet displaying live blur against the page backdrop.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>

            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline">Open Drawer</Button>
              </DrawerTrigger>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Bottom Glass Drawer</DrawerTitle>
                  <DrawerDescription>Built with Vaul and frosted CSS tokens.</DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button variant="outline">Close Drawer</Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">Popover</Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 text-sm">
                <div className="font-medium mb-1">Active Tokens</div>
                <div className="font-mono text-xs opacity-80">
                  --glass-rgb: {glassConfig.rgb}
                  <br />
                  --glass-blur: {glassConfig.blur}px
                </div>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">Dropdown Menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Glass Presets</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {GLASS_PRESETS.slice(0, 4).map((preset) => (
                  <DropdownMenuItem
                    key={preset.id}
                    onClick={() => onApplyPreset(preset)}
                  >
                    {preset.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <HoverCard>
              <HoverCardTrigger asChild>
                <Button variant="outline">Hover Card</Button>
              </HoverCardTrigger>
              <HoverCardContent className="text-xs">
                <div className="font-semibold mb-1">css.glass Compatible</div>
                <p className="opacity-80">
                  Hover cards inherit frosted blur and specular rim borders directly from CSS variables.
                </p>
              </HoverCardContent>
            </HoverCard>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Tooltip</Button>
              </TooltipTrigger>
              <TooltipContent>Frosted Tooltip Surface</TooltipContent>
            </Tooltip>

            <ContextMenu>
              <ContextMenuTrigger className="inline-flex h-9 items-center rounded-md border border-dashed border-white/40 bg-white/10 px-4 text-xs">
                Right-click here
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem onClick={onOpenCustomizer}>
                  Open Glass Customizer
                </ContextMenuItem>
                <ContextMenuItem onClick={() => toast.info("Context action triggered")}>
                  Inspect CSS Tokens
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          </CardContent>
        </Card>
      ),
    },
    {
      id: "feedback",
      title: "Feedback & Status",
      subtitle: "Alerts, toasts (Sonner), progress bars, skeletons, and spinners",
      keywords: ["feedback", "alert", "toast", "sonner", "progress", "skeleton", "spinner"],
      render: () => (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Alert>
              <RocketIcon className="size-4" />
              <AlertTitle>Single Source of Truth Active</AlertTitle>
              <AlertDescription>
                Every glass surface reads directly from styles/glass-customizer.css.
              </AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircleIcon className="size-4" />
              <AlertTitle>Low Contrast Warning</AlertTitle>
              <AlertDescription>
                When alpha is very low on bright backdrops, toggle Dark Ink Text in the customizer.
              </AlertDescription>
            </Alert>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                onClick={() => toast.success("Saved frosted theme snapshot!")}
              >
                Trigger Success Toast
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast("Preview updated across all surfaces.")}
              >
                Neutral Toast
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Progress, Spinner & Skeleton</CardTitle>
              <CardDescription>Loading states over frosted glass</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5">
              <div className="grid gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span>Theme Build Progress</span>
                  <span className="font-mono">{progress}%</span>
                </div>
                <Progress value={progress} />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setProgress((p) => (p >= 100 ? 20 : p + 20))}
                  >
                    Step Progress
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <Spinner />
                <span className="opacity-85">Syncing backdrop-filter tokens...</span>
              </div>

              <div className="flex items-center space-x-3">
                <Skeleton className="size-10 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-3.5 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "data",
      title: "Data & Disclosure",
      subtitle: "Charts, Tables, Accordion, Collapsible, Carousel, Resizable, Avatar, AspectRatio & ScrollArea",
      keywords: [
        "data",
        "chart",
        "table",
        "accordion",
        "collapsible",
        "carousel",
        "resizable",
        "avatar",
        "aspect ratio",
        "scroll area",
      ],
      render: () => (
        <div className="grid gap-5">
          <div className="grid gap-5 xl:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Glass Analytics Chart (Recharts)</CardTitle>
                <CardDescription>Interactive tooltips styled with glass tokens</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={CHART_CONFIG} className="h-56 w-full">
                  <BarChart data={CHART_DATA}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="glass" name="Glass Views" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="blur" name="Preset Saves" fill="#c084fc" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <div className="flex flex-col gap-3">
              <Table>
                <TableCaption>Active surface bindings synced to glass-customizer.css</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Surface</TableHead>
                    <TableHead>Blur</TableHead>
                    <TableHead>Alpha</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {INVOICES.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-mono text-xs">{row.id}</TableCell>
                      <TableCell className="font-medium">{row.surface}</TableCell>
                      <TableCell className="font-mono text-xs">{row.blur}</TableCell>
                      <TableCell className="font-mono text-xs">{row.alpha}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{row.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger>How does the single CSS file work?</AccordionTrigger>
                <AccordionContent>
                  Every shadcn/ui component uses a <code className="font-mono text-xs">data-slot</code> selector styled inside <code className="font-mono text-xs">styles/glass-customizer.css</code>.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Can I save slider edits directly to disk?</AccordionTrigger>
                <AccordionContent>
                  Yes. In development mode, click Save to styles/glass-customizer.css inside the customizer drawer.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Does it work offline?</AccordionTrigger>
                <AccordionContent>
                  100%. The generator is self-built with zero external iframes or CORS dependencies.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Carousel & Resizable Panels</CardTitle>
                <CardDescription>Drag the divider or slide between presets</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <Carousel className="w-full">
                  <CarouselContent>
                    {GLASS_PRESETS.slice(0, 4).map((preset) => (
                      <CarouselItem key={preset.id} className="basis-full sm:basis-1/2">
                        <div className="rounded-xl border border-white/25 bg-white/10 p-4 h-full flex flex-col justify-between gap-2">
                          <div>
                            <div className="text-sm font-semibold">{preset.name}</div>
                            <p className="text-xs opacity-75">{preset.description}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onApplyPreset(preset)}
                          >
                            Apply Preset
                          </Button>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <CarouselPrevious />
                    <CarouselNext />
                  </div>
                </Carousel>

                <div className="h-24 rounded-xl border border-white/25 overflow-hidden">
                  <ResizablePanelGroup orientation="horizontal">
                    <ResizablePanel defaultSize={50} minSize={25}>
                      <div className="flex h-full items-center justify-center bg-white/10 text-xs font-medium">
                        Left Glass Panel
                      </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize={50} minSize={25}>
                      <div className="flex h-full items-center justify-center bg-white/5 text-xs font-medium">
                        Right Glass Panel
                      </div>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Avatars & AspectRatio</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex items-center -space-x-2">
                  <Avatar><AvatarFallback>GL</AvatarFallback></Avatar>
                  <Avatar><AvatarFallback>SH</AvatarFallback></Avatar>
                  <Avatar><AvatarFallback>AI</AvatarFallback></Avatar>
                  <Avatar><AvatarFallback>+9</AvatarFallback></Avatar>
                </div>
                <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg border border-white/25 bg-gradient-to-br from-sky-400/40 via-purple-400/35 to-pink-400/40 flex items-center justify-center text-xs font-medium">
                  16:9 Glass Media Container
                </AspectRatio>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Collapsible</CardTitle>
              </CardHeader>
              <CardContent>
                <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen}>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" size="sm" className="w-full justify-between">
                      Inspect Active Tokens
                      <ChevronRightIcon
                        className={`size-4 transition-transform ${
                          collapsibleOpen ? "rotate-90" : ""
                        }`}
                      />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-3 space-y-1.5 rounded-lg border border-white/20 bg-white/10 p-3 font-mono text-xs">
                    <div>rgb: {glassConfig.rgb}</div>
                    <div>alpha: {glassConfig.alpha}</div>
                    <div>blur: {glassConfig.blur}px</div>
                    <div>radius: {glassConfig.radius}px</div>
                  </CollapsibleContent>
                </Collapsible>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Scroll Area</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-32 rounded-lg border border-white/20 bg-white/5 p-3">
                  <div className="space-y-2 text-xs">
                    {GLASS_PRESETS.map((preset) => (
                      <div
                        key={preset.id}
                        className="flex items-center justify-between border-b border-white/10 pb-2 last:border-0"
                      >
                        <span className="font-medium">{preset.name}</span>
                        <span className="font-mono opacity-70">{preset.config.blur}px</span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: "ai",
      title: "AI Components",
      subtitle: "Chat bubbles, collapsible tool-call blocks, and interactive prompt bar",
      keywords: ["ai", "chat", "prompt", "message", "tool call", "assistant", "streaming"],
      render: () => <AIComponentsSection glassConfig={glassConfig} />,
    },
  ];

  const query = searchQuery.trim().toLowerCase();
  const visibleSections = sections.filter((section) => {
    const matchesCategory =
      activeCategory === "all" || section.id === activeCategory;
    if (!matchesCategory) return false;
    if (!query) return true;
    return (
      section.title.toLowerCase().includes(query) ||
      section.subtitle.toLowerCase().includes(query) ||
      section.keywords.some((kw) => kw.includes(query))
    );
  });

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      {/* Hero Banner */}
      <Card>
        <CardHeader className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <SparklesIcon className="size-3" />
                Live Workbench
              </Badge>
              <Badge variant="outline" className="font-mono">
                blur {glassConfig.blur}px
              </Badge>
              <Badge variant="outline" className="font-mono">
                alpha {glassConfig.alpha.toFixed(2)}
              </Badge>
              <Badge variant="outline" className="font-mono">
                radius {glassConfig.radius}px
              </Badge>
            </div>
            <CardTitle className="text-2xl tracking-tight">
              glasskit-ui
            </CardTitle>
            <CardDescription className="max-w-2xl">
              Every shadcn/ui component and AI primitive reads live glassmorphism tokens from one master file:{" "}
              <code className="font-mono text-xs underline decoration-white/40">
                styles/glass-customizer.css
              </code>
              .
            </CardDescription>
          </div>
          <Button onClick={onOpenCustomizer} className="shrink-0">
            <SlidersHorizontalIcon className="size-4" />
            Open Glass Customizer
          </Button>
        </CardHeader>
        <CardFooter className="flex flex-wrap gap-2 pt-0">
          {GLASS_PRESETS.map((preset) => (
            <Button
              key={preset.id}
              variant="outline"
              size="sm"
              onClick={() => onApplyPreset(preset)}
            >
              {preset.name}
            </Button>
          ))}
        </CardFooter>
      </Card>

      {visibleSections.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-sm opacity-80">
              No components match &ldquo;{searchQuery}&rdquo;.
            </p>
          </CardContent>
        </Card>
      ) : (
        visibleSections.map((section) => (
          <section key={section.id} id={section.id} className="flex flex-col gap-3 scroll-mt-20">
            <div className="flex items-end justify-between gap-2 px-1">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="text-xs opacity-75">{section.subtitle}</p>
              </div>
              <Badge variant="outline" className="capitalize">
                {section.id}
              </Badge>
            </div>
            {section.render()}
            <Separator className="mt-2 opacity-30" />
          </section>
        ))
      )}
    </div>
  );
}
