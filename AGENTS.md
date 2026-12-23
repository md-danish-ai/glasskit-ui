<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md - glasskit-ui Engineering Standards

These instructions apply to all AI agents and developers working inside `glasskit-ui/`. Read and follow them strictly before creating, editing, moving, or deleting any file.

**Primary objective:** Write code that is readable, predictable, modular, secure, accessible, and maintainable. Optimize for thoughtful engineering and long-term ownership - not merely code that looks human-written.

---

## 1. Stack, Dependencies, and Version Awareness

`glasskit-ui` is a Next.js App Router Glassmorphism Theme Template and live theming workbench for `shadcn/ui` and AI UI components:

- Next.js `16.5.3` (App Router, `cacheComponents: true`, `partialPrefetching: true`, Turbopack with `@tailwindcss/turbopack`)
- React `19.3.1` & `react-dom` `19.3.1`
- TypeScript `^5` (`strict: true`)
- Tailwind CSS `4.3.3` (`app/globals.css`) + `tw-animate-css` + `styles/glass-transitions.css`
- `shadcn/ui` (`new-york` style, `rsc: true`, `baseColor: "neutral"`, `cssVariables: true`, `iconLibrary: "lucide"`) built on `radix-ui` (61 official registry primitives in `components/ui/`)
- Lucide icons (`lucide-react`), `sonner` (toasts), `class-variance-authority`, `clsx`, `tailwind-merge`
- React Hook Form + Zod (`@hookform/resolvers`), TanStack Query (`@tanstack/react-query`), TanStack Table (`@tanstack/react-table`), `motion` (`motion/react` with `LazyMotion` + `domAnimation`), Recharts `v3`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-resizable-panels`, `vaul`, `@base-ui/react`, `@shadcn/react`, and `ai`
- Next.js Route Handler: `app/api/glass-css/route.ts` (development-only writer for `styles/glass-customizer.css`)

**Dependency & version rules:**

- Use `npm` and the existing `package-lock.json` (never introduce a second lockfile).
- Respect installed dependency versions in `package.json`; verify APIs against the installed package rather than assuming older Next.js, React, Radix, Tailwind, Recharts, or Zod patterns.
- Before writing Next.js-specific code, inspect the relevant guide under `node_modules/next/dist/docs/`.
- Do not add another UI library, state manager, styling framework, or duplicate dependency, and do not upgrade packages merely for convenience without approval.
- Do not assume packages that are not installed (e.g., GSAP, AOS, legacy `framer-motion`, external state stores, or an external backend) exist in this repo.

---

## 2. Mandatory Pre-Coding Inspection & Reuse

Inspect the actual repository before editing - never rely solely on memory, summaries, or assumptions.

1. Check `git status` and diffs first; preserve existing user changes and avoid unrelated edits.
2. Inspect `package.json`, `tsconfig.json`, and `components.json` before adding imports or dependencies.
3. Inspect the target feature, neighboring components, and `styles/glass-customizer.css` if styling, tokens, or surfaces change.
4. Search existing modules before creating anything new:
   - `@ui/*` (official `shadcn/ui` primitives)
   - `@ui-cards/*` (reusable glass card library: `KpiCard`, `ChartCard`, `FeatureCard`, `GlassSectionCard`, `EmptyStateCard`, `StatusCard`)
   - `@components/shared/*` (`ThemeShell`, `AppSidebar`, `AppHeader`, `PageHeader`, `CodePreview`, `CommandPalette`, `ThemePresetSelect`, `SidebarUserMenu`, `motion-primitives`)
   - `@components/ui-skeleton/*` (`DashboardSkeleton`, `ComponentGridSkeleton`)
   - `@features/*` (`dashboard`, `components-showcase`, `ai`, `customizer`)
   - `@hooks/*` (`useIsMobile`, `useGlassTheme`, `useSaveGlassCssMutation`, `useClipboard`, `useDebounce`, `useKeyboardShortcut`)
   - `@api/*` (`apiRequest`, `http`, `ApiError`, `isApiError` in `http-client.ts`, feature APIs like `glass-css.api.ts`)
   - `@data/*` (typed static mock datasets — zero React/JSX)
   - `@schemas/*` (shared Zod validation schemas)
   - `@app-types/*` (shared TypeScript domain types)
   - `@config/*` (`SITE_CONFIG`, `NAVIGATION_TREE`, route helpers)
   - `@providers/*` (`AppProviders` in `components/providers/` — wraps `QueryClientProvider`, `MotionConfig`, `LazyMotion`, `GlassThemeContext`, `DirectionProvider`, `TooltipProvider`, `Toaster`)
   - `@animations/*` (`motion-presets.ts` in `lib/animations/`) + `styles/glass-transitions.css` + reusable wrappers in `components/shared/motion-primitives.tsx` + AI motion in `components/ai/ai-motion.tsx`
   - `@lib/utils` (`cn`)

**Reuse before creating:** Never write a competing `cn()` helper, mobile breakpoint hook, clipboard hook, debounce hook, hex/RGB converter, glass CSS token generator, preset list, card wrapper, toast wrapper, or duplicate UI primitive when one already exists.

---

## 3. Mandatory Import Aliases

Keep `tsconfig.json` and `components.json` configured with these exact aliases (no `@/*` catch-all):

| Alias           | Target                   | Purpose                                             |
| --------------- | ------------------------ | --------------------------------------------------- |
| `@ui/*`         | `components/ui/*`        | All `shadcn/ui` primitives (mandatory)              |
| `@ui-cards/*`   | `components/ui-cards/*`  | Reusable glass cards & requirement-specific cards   |
| `@components/*` | `components/*`           | Shared shell, skeletons, AI, customizer helpers     |
| `@features/*`   | `components/features/*`  | Domain feature UI & logic                           |
| `@providers/*`  | `components/providers/*` | Root React context providers                        |
| `@hooks/*`      | `hooks/*`                | Reusable client hooks (`shadcn` convention)         |
| `@lib/*`        | `lib/*`                  | Pure cross-component utilities (`cn`, formatters)   |
| `@api/*`        | `lib/api/*`              | Typed client API wrappers                           |
| `@config/*`     | `lib/config/*`           | Site metadata, SEO defaults, nested navigation tree |
| `@data/*`       | `lib/data/*`             | Centralized static mock datasets (zero React/JSX)   |
| `@schemas/*`    | `lib/schemas/*`          | Shared Zod validation schemas                       |
| `@app-types/*`  | `lib/types/*`            | Shared TS domain types (never `@types/*`)           |
| `@animations/*` | `lib/animations/*`       | TS motion presets (CSS keyframes in `styles/`)      |

```tsx
// Correct
import { Button } from "@ui/button";
import { KpiCard } from "@ui-cards/kpi-card";
import { DashboardFeature } from "@features/dashboard/dashboard-feature";
import { PageHeader } from "@components/shared/page-header";
import { useGlassTheme } from "@hooks/use-glass-theme";
import { saveGlassCss } from "@api/glass-css.api";
import { REVENUE_AREA_DATA } from "@data/charts";
import { profileFormSchema } from "@schemas/forms.schema";
import type { GlassConfig } from "@app-types/glass";
import { SITE_CONFIG } from "@config/site";
import { cn } from "@lib/utils";

// Prohibited
import { Button } from "@/components/ui/button";
import { Button } from "@/ui/button";
import { cn } from "@/lib/utils";
import { Button } from "../../../components/ui/button";
import { REVENUE_AREA_DATA } from "../../data/charts";
```

- Never use `@/*`, `@/ui/*`, `@/components/*`, `@/components/ui/*`, `@/hooks/*`, `@/lib/*`, `@/data/*`, `@/features/*`, `@/api/*`, `@/schemas/*`, `@/app-types/*`, `@/config/*`, `@/providers/*`, or `@/animations/*`.
- Never use duplicate long paths instead of a folder's canonical alias (for example, always use `@api/*` instead of `@lib/api/*`, `@data/*` instead of `@lib/data/*`, `@features/*` instead of `@components/features/*`, `@providers/*` instead of `@components/providers/*`, and never name an alias `@types/*` because it conflicts with npm DefinitelyTyped packages).
- Never import `shadcn/ui` primitives or `lib/data/*` via relative paths across folders.
- Never invent unconfigured aliases unless explicitly added to `tsconfig.json` and `components.json`.
- Use relative imports (`./...`) only for tightly coupled files inside the same subfolder (for example, `components/features/dashboard/dashboard-feature.tsx` importing `./charts-grid`).

---

## 4. Architecture, SEO Routes, and Layer Boundaries

Preserve this modular theme-template structure:

```text
glasskit-ui/
├── app/                              # Thin SEO routes, metadata, layouts, route handlers only
│   ├── api/glass-css/route.ts        # Dev-only CSS writer
│   ├── dashboard/page.tsx            # SEO metadata → <DashboardFeature />
│   ├── components/[category]/page.tsx# SEO metadata + generateStaticParams → <ComponentsFeature />
│   ├── ai/[category]/page.tsx        # SEO metadata + generateStaticParams → <AIFeature />
│   ├── globals.css                   # Tailwind v4 + shadcn tokens + .glass-tone-light
│   ├── layout.tsx                    # Root layout: imports globals, styles CSS + AppProviders
│   ├── loading.tsx / error.tsx / not-found.tsx
│   ├── page.tsx                      # Default Dashboard landing route with SEO metadata
│   ├── robots.ts                     # Search engine robots policy
│   └── sitemap.ts                    # Generated XML sitemap
├── components/
│   ├── ui/                           # Official shadcn/ui primitives (@ui/*)
│   ├── ui-cards/                     # Reusable glass cards (@ui-cards/*)
│   ├── shared/                       # ThemeShell, AppSidebar, AppHeader, PageHeader, CodePreview, CommandPalette
│   ├── ui-skeleton/                  # Shared loading skeletons
│   ├── ai/                           # Reusable AI presentation primitives
│   ├── customizer/                   # Glass customizer tool, presets, CSS generator
│   ├── providers/                    # Root client providers (@providers/*)
│   └── features/                     # Complete domain feature code (@features/*)
│       ├── dashboard/                # KPI overview + all Recharts chart types
│       ├── components-showcase/      # actions, forms, navigation, overlays, feedback, data-display
│       └── ai/                       # inputs, chat, tool-calling
├── docs/                             # Project documentation
├── hooks/                            # Reusable client hooks (@hooks/*)
├── lib/                              # All non-UI code (@lib/*)
│   ├── animations/                   # Motion presets (@animations/*)
│   ├── api/                          # Typed client API functions (@api/*, zero React)
│   ├── config/                       # SITE_CONFIG & NAVIGATION_TREE (@config/*)
│   ├── data/                         # Typed static mock datasets (@data/*, zero React/JSX)
│   ├── schemas/                      # Shared Zod schemas (@schemas/*)
│   ├── types/                        # Shared TypeScript types (@app-types/*)
│   └── utils.ts                      # Pure helpers (cn)
├── public/                           # Static assets
└── styles/
    ├── glass-customizer.css          # Single source of truth for glass tokens
    └── glass-transitions.css         # CSS-first keyframes & reduced-motion transitions
```

### Verified Application Routes (SEO-First)

- `/` & `/dashboard` — Dashboard overview with KPIs & all Recharts chart types (default landing view)
- `/components/actions` — Button, Button Group, Badge, Toggle, Toggle Group, Kbd
- `/components/forms` — Inputs, Selects, Combobox, Sliders, Calendar, OTP, Field + active React Hook Form + Zod forms
- `/components/navigation` — Tabs, Breadcrumb, Menubar, Navigation Menu, Pagination, Command, Direction
- `/components/overlays` — Dialog variants, Alert Dialog, Sheet, Drawer, Popover, Hover Card, Dropdown Menu, Context Menu, Tooltip
- `/components/feedback` — Spinners, glass loaders, Progress, Skeleton, Alert, Empty, Sonner toasts
- `/components/data-display` — Table, Card, Accordion, Collapsible, Carousel, Avatar, Aspect Ratio, Scroll Area, Item
- `/ai/inputs` — Prompt bar, attachment upload, suggestion chips, model/parameter selector
- `/ai/chat` — Multi-turn chat, official `@ui/message`, `@ui/bubble`, `@ui/marker`, `@ui/attachment`, `@ui/message-scroller`, streaming simulation
- `/ai/tool-calling` — Running, complete, error, approval, and multi-step collapsible JSON trace blocks
- `/api/glass-css` — `POST` endpoint (development-only) to persist generated CSS to `styles/glass-customizer.css`

### Layer Ownership & Rules

- **`app/`:** Thin SEO route definitions, `generateMetadata`, `generateStaticParams`, `sitemap.ts`, `robots.ts`, and `loading.tsx`/`error.tsx`/`not-found.tsx`. **Zero heavy feature JSX or business logic inside `page.tsx`** — import directly from `@features/*`. Prefer Server Components by default.
- **`components/features/` (`@features/*`):** Complete feature UI, interaction logic, and domain sub-components. Consume `@ui/*`, `@ui-cards/*`, `@data/*`, `@schemas/*`, `@hooks/*`, and `@api/*`.
- **`components/ui-cards/` (`@ui-cards/*`):** Reusable glass cards and requirement-specific card compositions (KPI, Chart, Feature, Glass Section, Empty State, Status).
- **`components/shared/`:** Cross-feature layout & utility components (`ThemeShell`, `AppSidebar`, `AppHeader`, `PageHeader`, `CodePreview`, `CommandPalette`).
- **`components/providers/` (`@providers/*`):** Client root providers (`AppProviders` persists selected theme/backdrop/tone across route transitions).
- **`components/ui/`:** Clean official `shadcn/ui` primitives; keep them on Tailwind + `tw-animate-css` (never add `motion` inside `components/ui/*`). Put global glass overrides in `styles/glass-customizer.css`.
- **`components/ui-skeleton/`:** Pure Tailwind skeletons (zero JS animation overhead during Suspense streaming).
- **`components/ai/` (`@components/ai/*`):** Reusable AI presentation & chatbot motion primitives (`AIMessage`, `AIPromptInput`, `AIToolCall`, `TextShimmer`, `TypingWave`, `StreamingCaret`, `VoiceWaveform`).
- **`lib/api/` (`@api/*`):** Pure typed HTTP wrappers (no React imports, no toasts, no router calls).
- **`lib/data/` (`@data/*`):** Static typed mock datasets only (zero React, zero JSX, zero side effects).
- **`lib/schemas/` (`@schemas/*`):** Shared Zod schemas used by both forms and API validation.
- **`lib/types/` (`@app-types/*`):** Shared domain types preventing circular imports.
- **`lib/config/` (`@config/*`):** `SITE_CONFIG` (SEO defaults) and `NAVIGATION_TREE` (single source of truth for sidebar, breadcrumbs, counts, and command palette).
- **`lib/animations/` (`@animations/*`):** Pure TS motion presets; CSS keyframes live in `styles/glass-transitions.css` with `@media (prefers-reduced-motion: reduce)`.
- **`styles/glass-customizer.css`:** Single source of truth for all glassmorphism tokens, imported **after** `app/globals.css` and `styles/glass-transitions.css`. Always place `-webkit-backdrop-filter` **before** `backdrop-filter`.

---

## 5. Human-Readable Code and Component Design

- Target **under ~250–300 lines** per component file as a maintainability guideline.
- Split oversized files into focused domain modules (never create giant monolithic showcase files).
- Do not over-fragment trivial 10-line JSX snippets into separate files.
- **Naming:** Use domain-specific names (`glassConfig`, `backdropTheme`, `applyGlassConfigToDocument`, `handleApplyPreset`, `revenueChartData`). Avoid filler names (`data2`, `tempObj`, `handleStuff`, `helper`).
- **Control flow:** Prefer early returns and shallow nesting.
- **Strict TypeScript:** Never use `any`; use `unknown` + narrowing or `z.infer<typeof schema>`.
- **Zero clutter:** No dead code, unused imports, commented-out JSX, debug `console.log`s, or unnecessary boolean coercion.

---

## 6. React, State, and Browser Side-Effect Hygiene

- **Derived state first:** Compute derived values during render (or `useMemo` when genuinely expensive). Never mirror props/config into `useState` + `useEffect`.
- **Use `useSyncExternalStore` for browser snapshots:** Follow `hooks/use-mobile.ts`.
- **`useEffect` only for external systems:** CSS variables, `glass-tone-light` class, event listeners, timers, `URL.createObjectURL` — always with deterministic cleanup.
- **Client requests & error handling:** All HTTP calls must go through `@api/http-client` (`apiRequest` / `http.get|post|put|patch|delete`) inside feature API files (`lib/api/*.api.ts`), consumed via TanStack Query hooks in `hooks/`. Never call raw `fetch()` inside UI components. Handle `ApiError` safely and show feedback via `sonner` `toast.error(...)`. Guard browser-only APIs for SSR safety.

---

## 7. UI, Forms, Accessibility, and Security

- **UI & `shadcn/ui`:** Check `components/ui/` before adding primitives. Install missing components via `npx shadcn@latest add <component>` and verify imports use `@ui/*` and `@lib/utils` (remove any stray literal `@ui/` folder or duplicate `cn` package if emitted by CLI).
- **Accessibility:** Prefer native `<button>` and `<Link>`, add explicit `aria-label` to icon-only controls, support keyboard navigation (`Escape`, `Ctrl+K`, `Ctrl+B`, Radix focus trap), respect reduced motion, keep readable contrast across both dark and light (`glass-tone-light`) themes, and keep decorative backdrops `aria-hidden="true"` + `pointer-events-none`.
- **Forms & Validation:** Use React Hook Form + Zod (`@hookform/resolvers`) with schemas from `@schemas/*`, inline errors (`aria-invalid` + messages), disabled submit while submitting, toast confirmation, and reset controls.
- **Security:**
  - `app/api/glass-css/route.ts` MUST stay dev-only (`403`), JSON parse guard (`400`), Zod/string validation (`400`), payload limit (`<= 100_000` bytes, `413`), and fixed write target (`MASTER_CSS_PATH`).
  - Never store secrets/tokens in `localStorage`, `sessionStorage`, URLs, or client bundles.
  - Never pass untrusted or AI-generated content to `dangerouslySetInnerHTML`.
  - Keep the CSS customizer self-hosted (no external iframes, scraping, or remote executable styles).

---

## 8. glasskit-ui Product, Theme Template & Domain Rules

1. **Single source of truth for glass tokens:** Every glass token lives in `styles/glass-customizer.css`, synced identically with `generateFullStylesheetCss()` in `components/customizer/glass-css-generator.ts`.
2. **Backdrop-filter order (mandatory):** Always write `-webkit-backdrop-filter` **before** `backdrop-filter` so Turbopack/LightningCSS preserves the standard property.
3. **Single source of truth for presets & backdrops:** `GLASS_PRESETS` in `components/customizer/glass-presets.ts` drives Header dropdown, Hero buttons, Customizer Presets, Backdrop pills, Form Selects, Default (`GLASS_PRESETS[0]` — `Daylight Paper`), and Reset.
4. **Dashboard first with all major Recharts types:** `/` and `/dashboard` render KPI cards plus Area, Stacked Area, Bar, Grouped/Stacked/Horizontal Bar, Line, Multi-Line, Composed, Pie, Donut, Radar, Radial Bar, Scatter, Funnel, and Treemap charts using `@data/*`.
5. **Centralized `@data/*`:** All mock datasets live in `lib/data/` (zero React/JSX).
6. **Nested sidebar navigation (`@config/navigation`):** Top `Dashboard`, collapsible `Components` (`Buttons & Actions`, `Forms & Validation`, `Navigation`, `Dialogs & Overlays`, `Loaders & Feedback`, `Tables & Data Display`), and collapsible `AI Components` (`Prompt Inputs`, `Chat & Messages`, `Tool Calls & Traces`).
7. **Forms & Active Validation:** Every showcased form uses live React Hook Form + Zod validation with schemas from `@schemas/*`.
8. **Dedicated Overlays & Loaders:** Overlays live under `Components → Dialogs & Overlays`; all spinners/loaders/progress/skeletons/alerts/empty/toasts live under `Components → Loaders & Feedback`.
9. **Reusable Cards (`@ui-cards/*`):** Put reusable glass cards and requirement-specific cards inside `components/ui-cards/`.
10. **Strict Animation Standards (`motion/react`):**
    - Use `motion` (`motion/react`) with `<MotionConfig reducedMotion="user">` + `<LazyMotion features={domAnimation} strict>` in `AppProviders`.
    - Always import `m` (never the full `motion` object) inside client components to keep the bundle minimal.
    - Pure TS easing/spring/viewport presets live in `lib/animations/motion-presets.ts` (`@animations/*`).
    - Reusable scroll/hover/ripple/page wrappers live in `components/shared/motion-primitives.tsx`.
    - AI chatbot motion primitives (`TextShimmer`, `TypingWave`, `StreamingCaret`, `VoiceWaveform`, message pop-in, tool-call running/complete/error motion) live in `components/ai/`.
    - Never put `motion` inside `components/ui/*`, `components/ui-skeleton/*`, or make `components/ui-cards/*` client-only unnecessarily — wrap cards in `components/features/*`.
    - Animate only GPU-composited properties (`transform`, `opacity`); never animate `backdrop-filter: blur(...)`, `width`, `height`, `top`, or `left`.
11. **Repo naming consistency:** Keep `glasskit-ui` consistent across `package.json`, `package-lock.json`, metadata, branding, and docs.

---

## 9. Strict Do's & Don'ts

### DO

- Check `git status`, diffs, `package.json`, `tsconfig.json`, and `components.json` before editing.
- Read relevant docs in `node_modules/next/dist/docs/` before writing Next.js-specific code.
- Keep `app/` routes thin with SEO metadata and put complete UI/logic inside `components/features/*`.
- Use all configured aliases (`@ui/*`, `@ui-cards/*`, `@components/*`, `@features/*`, `@hooks/*`, `@api/*`, `@data/*`, `@schemas/*`, `@app-types/*`, `@config/*`, `@providers/*`, `@animations/*`, `@lib/*`).
- Put reusable & requirement-specific cards inside `components/ui-cards/` (`@ui-cards/*`).
- Keep all static mock datasets in `lib/data/` (`@data/*`) and all Zod schemas in `lib/schemas/` (`@schemas/*`).
- Reuse `GLASS_PRESETS`, `NAVIGATION_TREE`, `cn`, `useIsMobile`, `useClipboard`, `useGlassTheme`, `@api/http-client`, `@animations/motion-presets`, and `@ui-cards/*`.
- Use `m` from `motion/react` inside `LazyMotion` (`domAnimation`, `strict`) with `MotionConfig reducedMotion="user"`.
- Keep `styles/glass-customizer.css` and `generateFullStylesheetCss()` 100% synced, with `-webkit-backdrop-filter` before `backdrop-filter`.
- Maintain strict TypeScript (`no any`), clean `useEffect` cleanup, accessible labels/keyboard nav, reduced motion, and dev-only API guards.
- Run and report exact verification command outcomes honestly.

### DON'T

- Don't remove or alter the auto-generated `<!-- BEGIN:nextjs-agent-rules -->` or `<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
