import type { ComponentUsageRow } from "@app-types/charts";

export const COMPONENT_USAGE_ROWS: ComponentUsageRow[] = [
  {
    id: "card",
    component: "Card",
    category: "Data Display",
    surface: "[data-slot=card]",
    status: "Synced",
    renders: "12.4k",
  },
  {
    id: "dialog",
    component: "Dialog",
    category: "Overlays",
    surface: "[data-slot=dialog-content]",
    status: "Active",
    renders: "8.2k",
  },
  {
    id: "combobox",
    component: "Combobox",
    category: "Forms & Validation",
    surface: "[data-slot=combobox-content]",
    status: "Active",
    renders: "5.7k",
  },
  {
    id: "select",
    component: "Select",
    category: "Forms & Validation",
    surface: "[data-slot=select-content]",
    status: "Synced",
    renders: "9.8k",
  },
  {
    id: "message-scroller",
    component: "MessageScroller",
    category: "AI Components",
    surface: "[data-slot=message-scroller]",
    status: "Beta",
    renders: "3.1k",
  },
  {
    id: "sidebar",
    component: "Sidebar",
    category: "Navigation",
    surface: "[data-slot=sidebar-inner]",
    status: "Synced",
    renders: "14.1k",
  },
];
