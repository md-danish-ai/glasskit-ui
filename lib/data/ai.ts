export type AIToolStatus = "running" | "complete" | "error";

export type AIToolTraceItem = {
  id: string;
  name: string;
  status: AIToolStatus;
  durationMs?: number;
  input: string;
  output?: string;
  defaultOpen?: boolean;
};

export type AIChatMessageFixture = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  attachment?: {
    title: string;
    description: string;
  };
  toolCall?: Omit<AIToolTraceItem, "id">;
};

export const AI_PROMPT_SUGGESTIONS: string[] = [
  "Generate Alpine Dawn glass CSS tokens",
  "Audit WCAG contrast for Daylight Paper",
  "Compare blur 12px vs 24px performance",
  "Scaffold a validated Zod dialog form",
];

export const AI_MODELS = [
  { id: "glass-pro", label: "Glass Pro", badge: "Balanced" },
  { id: "glass-fast", label: "Glass Flash", badge: "Low latency" },
  { id: "glass-think", label: "Glass Architect", badge: "Reasoning" },
] as const;

export const AI_INITIAL_CONVERSATION: AIChatMessageFixture[] = [
  {
    id: "m-1",
    role: "user",
    content:
      "Inspect styles/glass-customizer.css and verify both -webkit-backdrop-filter and standard backdrop-filter survive Turbopack bundling.",
    timestamp: "2m ago",
  },
  {
    id: "m-2",
    role: "assistant",
    content:
      "Verified. Every surface selector declares -webkit-backdrop-filter before backdrop-filter, keeping frosted blur active across cards, headers, sidebars, dialogs, selects, and AI bubbles.",
    timestamp: "1m ago",
    attachment: {
      title: "glass-customizer.css",
      description: "CSS · 20 backdrop scenes · synced tokens",
    },
    toolCall: {
      name: "verify_backdrop_filter_order",
      status: "complete",
      durationMs: 38,
      input: JSON.stringify({ file: "styles/glass-customizer.css", rules: 7 }, null, 2),
      output: JSON.stringify({ standardPreserved: true, webkitFirst: true }, null, 2),
    },
  },
];

export const AI_TOOL_TRACE_FIXTURES: AIToolTraceItem[] = [
  {
    id: "t-1",
    name: "sync_glass_tokens",
    status: "complete",
    durationMs: 64,
    defaultOpen: true,
    input: JSON.stringify({ target: ":root", syncRadius: true, presets: 20 }, null, 2),
    output: JSON.stringify({ updatedTokens: 11, status: "ok" }, null, 2),
  },
  {
    id: "t-2",
    name: "audit_wcag_contrast",
    status: "running",
    input: JSON.stringify({ preset: "Daylight Paper", tone: "light" }, null, 2),
  },
  {
    id: "t-3",
    name: "write_production_css",
    status: "error",
    durationMs: 12,
    input: JSON.stringify({ env: "production", path: "styles/glass-customizer.css" }, null, 2),
    output: JSON.stringify(
      { code: 403, error: "Disk writes are disabled outside development mode." },
      null,
      2
    ),
  },
];
