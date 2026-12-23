import type {
  AICategorySlug,
  ComponentCategorySlug,
  NavEntry,
  NavLeafItem,
} from "@app-types/navigation";
import { isNavGroup } from "@app-types/navigation";

export const COMPONENT_CATEGORY_SLUGS: ComponentCategorySlug[] = [
  "actions",
  "forms",
  "navigation",
  "overlays",
  "feedback",
  "data-display",
];

export const AI_CATEGORY_SLUGS: AICategorySlug[] = ["inputs", "chat", "tool-calling"];

export const NAVIGATION_TREE: NavEntry[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
    description: "KPI overview and 14 Recharts visualizations styled with live glass tokens.",
    count: 14,
  },
  {
    id: "components",
    label: "Components",
    icon: "components",
    defaultOpen: true,
    items: [
      {
        id: "actions",
        label: "Buttons & Actions",
        href: "/components/actions",
        icon: "actions",
        description: "Buttons, button groups, badges, toggles, toggle groups, and keyboard hints.",
        count: 6,
      },
      {
        id: "forms",
        label: "Forms & Validation",
        href: "/components/forms",
        icon: "forms",
        description:
          "Inputs, selects, combobox, sliders, calendar, date picker, OTP, field groups, and active Zod-validated forms.",
        count: 16,
      },
      {
        id: "navigation",
        label: "Navigation",
        href: "/components/navigation",
        icon: "navigation",
        description:
          "Tabs, breadcrumbs, menubar, navigation menu, pagination, command palette, and RTL direction.",
        count: 7,
      },
      {
        id: "overlays",
        label: "Dialogs & Overlays",
        href: "/components/overlays",
        icon: "overlays",
        description:
          "Dialogs, alert dialogs, sheets, drawers, popovers, hover cards, dropdowns, context menus, and tooltips.",
        count: 9,
      },
      {
        id: "feedback",
        label: "Loaders & Feedback",
        href: "/components/feedback",
        icon: "feedback",
        description:
          "Spinners, glass loaders, determinate/indeterminate progress bars, skeletons, alerts, empty states, and toasts.",
        count: 7,
      },
      {
        id: "data-display",
        label: "Tables & Data Display",
        href: "/components/data-display",
        icon: "data-display",
        description:
          "Data table (@tanstack/react-table), typography, reusable cards, accordions, collapsibles, carousels, avatars, aspect ratios, scroll areas, and items.",
        count: 11,
      },
    ],
  },
  {
    id: "ai",
    label: "AI Components",
    icon: "ai",
    defaultOpen: true,
    items: [
      {
        id: "inputs",
        label: "Prompt Inputs",
        href: "/ai/inputs",
        icon: "ai-inputs",
        description:
          "Prompt bars, attachment upload inputs, starter suggestion chips, and model/parameter selectors.",
        count: 4,
      },
      {
        id: "chat",
        label: "Chat & Messages",
        href: "/ai/chat",
        icon: "ai-chat",
        description:
          "Multi-turn threads, official shadcn/ui message/bubble/marker/attachment/scroller primitives, and streaming preview.",
        count: 5,
      },
      {
        id: "tool-calling",
        label: "Tool Calls & Traces",
        href: "/ai/tool-calling",
        icon: "ai-tools",
        description:
          "Running, complete, error, approval confirmation, and collapsible multi-step JSON tool trace blocks.",
        count: 4,
      },
    ],
  },
];

export const ALL_NAV_LEAVES: NavLeafItem[] = NAVIGATION_TREE.flatMap((entry) =>
  isNavGroup(entry) ? entry.items : [entry]
);

export function findNavLeafByHref(href: string): NavLeafItem | undefined {
  return ALL_NAV_LEAVES.find((leaf) => leaf.href === href);
}

export function getGroupItemCount(items: NavLeafItem[]): number {
  return items.reduce((sum, item) => sum + item.count, 0);
}
