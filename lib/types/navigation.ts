export type ComponentCategorySlug =
  | "actions"
  | "forms"
  | "navigation"
  | "overlays"
  | "feedback"
  | "data-display";

export type AICategorySlug = "inputs" | "chat" | "tool-calling";

export type NavIconKey =
  | "dashboard"
  | "components"
  | "actions"
  | "forms"
  | "navigation"
  | "overlays"
  | "feedback"
  | "data-display"
  | "ai"
  | "ai-inputs"
  | "ai-chat"
  | "ai-tools";

export type NavLeafItem = {
  id: string;
  label: string;
  href: string;
  icon: NavIconKey;
  description: string;
  count: number;
};

export type NavGroupItem = {
  id: string;
  label: string;
  icon: NavIconKey;
  defaultOpen?: boolean;
  items: NavLeafItem[];
};

export type NavEntry = NavLeafItem | NavGroupItem;

export function isNavGroup(entry: NavEntry): entry is NavGroupItem {
  return "items" in entry;
}
