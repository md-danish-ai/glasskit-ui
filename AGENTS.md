<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md - glasskit-ui Engineering Standards

These instructions apply to all AI agents and developers working inside `glasskit-ui/`. Read and follow them strictly before creating, editing, moving, or deleting any file.

**Primary objective:** Write code that is readable, predictable, modular, secure, accessible, and maintainable. Optimize for thoughtful engineering and long-term ownership - not merely code that looks human-written.

**Priority order when rules conflict:**
`Security & Auth isolation -> Contract compatibility -> Accessibility & UX correctness -> Reliability -> Maintainability -> Visual polish & Performance`

---

## 1. Stack, Dependencies, and Version Awareness

`glasskit-ui` is a production-ready Next.js App Router Glassmorphism Theme Template and live theming workbench for `shadcn/ui` and AI UI components:

- Next.js `16.5.3` (App Router, `cacheComponents: true`, `partialPrefetching: true`, Turbopack with `@tailwindcss/turbopack`)
- React `19.3.1` & `react-dom` `19.3.1`
- TypeScript `^5` (`strict: true`)
- Tailwind CSS `4.3.3` (`app/globals.css`) + `tw-animate-css` + `styles/glass-transitions.css` + `styles/glass-customizer.css`
- `shadcn/ui` (`new-york` style, `rsc: true`, `baseColor: "neutral"`, `cssVariables: true`, `iconLibrary: "lucide"`) built on `radix-ui` (61 official registry primitives in `components/ui/`)
- Lucide icons (`lucide-react`), `sonner` (toasts), `class-variance-authority`, `clsx`, `tailwind-merge`
- React Hook Form + Zod (`@hookform/resolvers`, `zod` `^4`), TanStack Query (`@tanstack/react-query` `^5`), TanStack Table (`@tanstack/react-table` `^9`)
- `motion` (`motion/react` with `LazyMotion` + `domAnimation`), Recharts `v3`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-resizable-panels`, `vaul`, `@base-ui/react`, `@shadcn/react`, and `ai`
- Linting & Formatting: `eslint` `^10` (`eslint-config-next` `16.5.3`), `prettier` `^3`
- Next.js Route Handlers:
  - `app/api/auth/{login,register,session,logout}/route.ts` (`HttpOnly` cookie session BFF)
  - `app/api/glass-css/route.ts` (development-only writer for `styles/glass-customizer.css`)

**Dependency & version rules:**

- Use `npm` and the existing `package-lock.json` (never introduce a second lockfile).
- Respect installed dependency versions in `package.json`; verify APIs against the installed package rather than assuming older Next.js, React, Radix, Tailwind, Recharts, TanStack Table, or Zod patterns.
- Before writing Next.js-specific code, inspect the relevant guide under `node_modules/next/dist/docs/`.
- Do not add another UI library, state manager, styling framework, or duplicate dependency without approval.
- Keep filename uppercase as `AGENTS.md` (use two-step `git mv` on case-insensitive filesystems if renaming).

---

## 2. Mandatory Pre-Coding Inspection & Reuse

Inspect the actual repository before editing - never rely solely on memory, summaries, or assumptions.

1. Check `git status` and diffs first; preserve existing user changes and avoid unrelated edits.
2. Inspect `package.json`, `tsconfig.json`, and `components.json` before adding imports or dependencies.
3. Inspect the target feature, neighboring components, and `styles/glass-customizer.css` if styling, tokens, or surfaces change.
4. Search existing modules before creating anything new:
   - `@ui` (official `shadcn/ui` primitives barrel)
   - `@ui-cards` (`KpiCard`, `ChartCard`, `FeatureCard`, `GlassSectionCard`, `EmptyStateCard`, `StatusCard`)
   - `@shared` (`ThemeShell`, `AppSidebar`, `AppHeader`, `PageHeader`, `CodePreview`, `CommandPalette`, `ConfirmDeleteDialog`, `DataTablePagination`, `TableLoadingRows`, `TableEmptyRow`, `ThemePresetSelect`, `SidebarUserMenu`, `motion-primitives`, `advanced-motion`)
   - `@skeleton` (per-route pure Tailwind skeletons: `AuthSkeleton`, `DashboardSkeleton`, `TablePageSkeleton`, `ComponentGridSkeleton`, etc.)
   - `@customizer` (`GLASS_PRESETS`, `generateFullStylesheetCss`, `GlassCustomizerTool`)
   - `@providers` (`AppProviders`, `AuthProvider`)
   - `@hooks` (`useIsMobile`, `useGlassTheme`, `useSaveGlassCssMutation`, `useClipboard`, `useDebounce`, `useKeyboardShortcut`, plus domain query hooks)
   - `@api` (`http-client.ts` with single-flight `401` refresh + domain `*.api.ts` modules + `auth-session.ts`)
   - `@data` (typed static mock datasets - zero React/JSX)
   - `@schemas` (shared Zod validation schemas)
   - `@app-types` (shared TypeScript domain types)
   - `@config` (`SITE_CONFIG`, `NAVIGATION_TREE`, `ENV`, route helpers)
   - `@animations` (`motion-presets.ts`)
   - `@lib/utils` (`cn`) and `@lib/auth/session-cookies` (server `HttpOnly` cookie helpers)

**Reuse before creating:** Never write a competing `cn()` helper, mobile breakpoint hook, clipboard hook, debounce hook, hex/RGB converter, glass CSS token generator, preset list, card wrapper, toast wrapper, delete confirmation modal, pagination bar, or duplicate UI primitive when one already exists.

---

## 3. Mandatory Import Aliases (Strict Single-Structure Barrels)

Keep `tsconfig.json` and `components.json` configured with these exact canonical barrel aliases (**no `@/*` catch-all**, **no `@components/*` parent catch-all**, **no duplicate `@ui` + `@ui/*`**, **never `@types/*`**):

| Alias         | Target                            | Purpose                                              |
| ------------- | --------------------------------- | ---------------------------------------------------- |
| `@ui`         | `components/ui/index.ts`          | Active `shadcn/ui` primitives barrel                 |
| `@ui-cards`   | `components/ui-cards/index.ts`    | Reusable glass cards barrel                          |
| `@shared`     | `components/shared/index.ts`      | Shell, dialogs, pagination, table states, motion     |
| `@skeleton`   | `components/ui-skeleton/index.ts` | Per-route pure Tailwind skeletons barrel             |
| `@customizer` | `components/customizer/index.ts`  | Glass customizer tool, presets, CSS generator barrel |
| `@ai`         | `components/ai/index.ts`          | Reusable AI presentation & motion primitives barrel  |
| `@features/*` | `components/features/*`           | Domain feature modules (direct per-page imports)     |
| `@providers`  | `components/providers/index.ts`   | Root React context providers barrel                  |
| `@hooks`      | `hooks/index.ts`                  | Reusable client & TanStack Query hooks barrel        |
| `@lib/*`      | `lib/*`                           | Pure utilities (`cn`) and server helpers (`auth/*`)  |
| `@api`        | `lib/api/index.ts`                | Typed client API wrappers barrel (zero React)        |
| `@config`     | `lib/config/index.ts`             | `ENV`, `SITE_CONFIG`, `NAVIGATION_TREE` barrel       |
| `@data`       | `lib/data/index.ts`               | Centralized static mock datasets barrel (zero JSX)   |
| `@schemas`    | `lib/schemas/index.ts`            | Shared Zod validation schemas barrel                 |
| `@app-types`  | `lib/types/index.ts`              | Shared TypeScript domain types barrel                |
| `@animations` | `lib/animations/index.ts`         | Pure TS motion presets barrel                        |

**Grouped barrel import rule:** Whenever a folder exposes a canonical barrel alias, import all symbols from that folder in a single grouped import instead of multiple deep subpath imports. Keep `@features/*` and `@lib/*` as direct subpath imports for clean per-page code splitting. Inside any barrel folder (for example, files inside `components/ui/`), use relative `./*` imports to avoid circular dependencies.

```tsx
// Correct
import { Button, Dialog, Input, Select } from "@ui";
import { KpiCard, ChartCard, EmptyStateCard } from "@ui-cards";
import {
  PageHeader,
  ConfirmDeleteDialog,
  DataTablePagination,
  TableLoadingRows,
  TableEmptyRow,
} from "@shared";
import { useGlassTheme, useClipboard } from "@hooks";
import { saveGlassCss } from "@api";
import { REVENUE_AREA_DATA } from "@data";
import { profileFormSchema } from "@schemas";
import type { GlassConfig } from "@app-types";
import { SITE_CONFIG, NAVIGATION_TREE } from "@config";
import { DashboardFeature } from "@features/dashboard/dashboard-feature";
import { cn } from "@lib/utils";

// Prohibited
import { Button } from "@/components/ui/button";
import { Button } from "@ui/button";
import { useGlassTheme } from "@hooks/use-glass-theme";
import { DashboardSkeleton } from "@components/ui-skeleton/dashboard-skeleton";
import { cn } from "@/lib/utils";
import { REVENUE_AREA_DATA } from "../../data/charts";
```

- When installing a primitive via `npx shadcn@latest add <component>`:
  1. Re-export it from `components/ui/index.ts` and verify zero duplicate exports.
  2. Convert any internal `@ui/*` imports inside `components/ui/*.tsx` to relative `./*` to prevent circular dependencies.
  3. Verify imports use `@ui` and `@lib/utils`, and remove any stray literal `@ui/` folder or duplicate `cn` helper if emitted by the CLI.
- Never import a folder's own barrel alias inside that folder (for example, never import `@ui` inside `components/ui/*` or `@hooks` inside `hooks/*`); always use relative `./*` imports.
- Remove any unused `"@components/*"` alias from `tsconfig.json` and `components.json` so all code adheres strictly to the barrel structure.

---

## 4. Architecture, Routes, and Layer Boundaries

Preserve this modular theme-template structure:

```text
glasskit-ui/
├── app/                              # Thin routes, SEO metadata, layouts, route-level loading, API handlers
│   ├── api/
│   │   ├── auth/                     # HttpOnly cookie BFF handlers (login, register, session, logout)
│   │   └── glass-css/route.ts        # Dev-only writer for styles/glass-customizer.css
│   ├── page.tsx                      # / -> <LoginFeature /> (auth entry; redirects when signed in)
│   ├── register/
│   │   ├── page.tsx                  # /register -> <RegisterFeature />
│   │   └── loading.tsx               # <AuthSkeleton fields={4} />
│   ├── dashboard/
│   │   ├── page.tsx                  # SEO metadata -> <DashboardFeature />
│   │   └── loading.tsx               # <DashboardSkeleton />
│   ├── components/[category]/
│   │   ├── page.tsx                  # SEO metadata + generateStaticParams -> <ComponentsFeature />
│   │   └── loading.tsx               # <ComponentGridSkeleton />
│   ├── ai/[category]/
│   │   ├── page.tsx                  # SEO metadata + generateStaticParams -> <AIFeature />
│   │   └── loading.tsx               # Matching skeleton
│   ├── globals.css                   # Tailwind v4 + shadcn tokens + .glass-tone-light
│   ├── layout.tsx                    # Root layout: CSS import order + AppProviders + ThemeShell
│   ├── loading.tsx                   # Must return null (never override child route skeletons)
│   ├── error.tsx / not-found.tsx
│   ├── robots.ts                     # Search engine robots policy
│   └── sitemap.ts                    # Generated XML sitemap
├── components/
│   ├── ui/                           # Official shadcn/ui primitives + index.ts (@ui)
│   ├── ui-cards/                     # Reusable glass cards + index.ts (@ui-cards)
│   ├── shared/                       # Shell, dialogs, pagination, table states, motion + index.ts (@shared)
│   ├── ui-skeleton/                  # Per-route pure Tailwind skeletons + index.ts (@skeleton)
│   ├── ai/                           # Reusable AI presentation & chatbot motion primitives
│   ├── customizer/                   # Glass customizer tool, presets, CSS generator + index.ts (@customizer)
│   ├── providers/                    # AppProviders, AuthProvider + index.ts (@providers)
│   └── features/                     # Complete domain feature UI & logic (@features/*)
│       ├── auth/                     # 1 file = 1 view (login-feature, register-feature)
│       ├── dashboard/                # KPI overview + all Recharts chart types
│       ├── components-showcase/      # actions, forms, navigation, overlays, feedback, data-display
│       └── ai/                       # inputs, chat, tool-calling
├── docs/                             # Project documentation
├── hooks/                            # Reusable client & TanStack Query hooks + index.ts (@hooks)
├── lib/                              # All non-UI code (@lib/*)
│   ├── animations/                   # Motion presets + index.ts (@animations)
│   ├── api/                          # http-client + domain *.api.ts + auth-session + index.ts (@api)
│   ├── auth/                         # session.ts (server HttpOnly cookie helpers)
│   ├── config/                       # env.ts, site.ts, navigation.ts + index.ts (@config)
│   ├── data/                         # Typed static mock datasets + index.ts (@data, zero JSX)
│   ├── schemas/                      # Shared Zod schemas + index.ts (@schemas)
│   ├── types/                        # Shared TS domain types + index.ts (@app-types)
│   └── utils.ts                      # Pure helpers (cn)
├── public/                           # Static assets
└── styles/
    ├── glass-customizer.css          # Single source of truth for glass tokens & surfaces
    └── glass-transitions.css         # CSS keyframes, spotlight, gradient flow, ripples, reduced-motion
```

### Layer Ownership Rules

- **`app/`:** Thin routes, `generateMetadata`, `generateStaticParams`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `sitemap.ts`, `robots.ts`, and API route handlers. **Zero heavy feature JSX or business logic inside `page.tsx`** - import directly from `@features/*`. Prefer Server Components by default, push `"use client"` down to leaf interactive components, and wrap dynamic client reads (`useSearchParams`, etc.) in `<Suspense>` under Next.js 16 `cacheComponents: true`.
- **Error & Not-Found contract:** Keep `app/error.tsx` and `app/not-found.tsx` styled with the active glass backdrop and tokens. Return consistent JSON error payloads (`{ message: string }`) from Route Handlers so `http-client.ts` parses them cleanly into `ApiError`.
- **`components/features/` (`@features/*`):** **1 file = 1 page/feature component** (avoid cramming multiple page views into a single file). When cloning `glasskit-ui` into a real product repo, delete unused showcase/demo folders cleanly rather than leaving dead code.
- **`components/ui-cards/` (`@ui-cards`):** Reusable glass cards and requirement-specific card compositions. Do not wrap `EmptyStateCard` inside an outer `<Card>` (prevents double border and double blur).
- **`components/shared/` (`@shared`):** Cross-feature shell & reusable patterns (`ThemeShell`, `AppSidebar`, `AppHeader`, `PageHeader`, `ConfirmDeleteDialog`, `DataTablePagination`, `TableLoadingRows`, `TableEmptyRow`, `CommandPalette`, `motion-primitives`, `advanced-motion`).
- **`components/providers/` (`@providers`):** `AppProviders` (`QueryClientProvider`, `MotionConfig`, `LazyMotion`, `GlassThemeContext`, `DirectionProvider`, `TooltipProvider`, `Toaster`) and `AuthProvider` (live user identity, never hardcoded names).
- **`components/ui/` (`@ui`):** Clean official `shadcn/ui` primitives; keep them on Tailwind + `tw-animate-css` (never add `motion` inside `components/ui/*`). Keep `Input` comfortably centered (`py-1.5 leading-normal placeholder:opacity-80`).
- **`components/ui-skeleton/` (`@skeleton`):** Pure Tailwind skeletons (zero JS animation overhead). Always align skeleton width (`w-full`) and vertical rhythm (`gap-4` / `space-y-4`) with the real page.
- **`lib/api/` (`@api`):** Split by domain (`*.api.ts` + `auth-session.ts` + `http-client.ts`). Zero React imports, no toasts, no router calls. Never create a single monolithic API file.
- **`lib/data/` (`@data`):** Static typed mock datasets only (zero React, zero JSX, zero side effects).
- **`lib/schemas/` (`@schemas`):** Shared Zod schemas for forms and API validation.
- **`lib/config/` (`@config`):** `ENV` (env vars with defaults), `SITE_CONFIG` (single source of truth for app name/metadata - avoid hardcoding `glasskit-ui` in UI components), and `NAVIGATION_TREE`.

---

## 5. Auth, Session Persistence & Two-Way Guard Rules

Ship `glasskit-ui` with a production-safe auth pattern out of the box (never rely on `localStorage`/`sessionStorage` for tokens):

1. **Routes:** `/` renders `<LoginFeature />` and `/register` renders `<RegisterFeature />` (avoid duplicating `/login`).
2. **Two-way `ThemeShell` guard:**
   - Hide Sidebar and Header on auth routes (`/` and `/register`).
   - Logged-out user opening a protected route -> `router.replace("/")` (render destination `<AuthSkeleton fields={2} />`, **never** plain `"Redirecting to sign in..."` text).
   - Logged-in user opening `/` or `/register` -> `router.replace("/dashboard")` (render destination `<DashboardSkeleton />`, **never** plain `"Redirecting to dashboard..."` text).
3. **HttpOnly cookie BFF:** `app/api/auth/{login,register,session,logout}/route.ts` use `lib/auth/session.ts` (`HttpOnly; SameSite=Lax`) so browser refresh (`F5`) preserves sessions cleanly without exposing tokens to JS. The demo credentials in `lib/auth/session.ts` are strictly for template preview and must be replaced with real backend verification and signed/opaque server sessions in production clones.
4. **Single-flight `401` refresh:** `lib/api/http-client.ts` coordinates concurrent `401` responses so token refresh runs once and retries all waiting requests. **Never pass manual `Authorization` headers inside feature `*.api.ts` calls** if it bypasses the interceptor's fresh-token injection on retry.
5. **Dynamic user profile:** Wire `SidebarUserMenu` and `AppHeader` avatar dropdown directly to live `useAuth()` user data (never hardcode placeholder names or roles like `"Admin"`).

---

## 6. Glass CSS, Layout, Skeletons & CRUD Standards

1. **CSS import order:** `app/layout.tsx` imports `globals.css`, then `styles/glass-transitions.css`, then `styles/glass-customizer.css`.
2. **Single source of truth for glass tokens:** Sync every token in `styles/glass-customizer.css` identically with `generateFullStylesheetCss()` in `components/customizer/glass-css-generator.ts`. Drive presets, backdrop pills, defaults, and reset from `GLASS_PRESETS` (`@customizer`).
3. **Backdrop-filter order (mandatory):** Always write `-webkit-backdrop-filter` **before** `backdrop-filter` so Turbopack/LightningCSS preserves the standard property.
4. **Scoped empty-state transparency:** Keep standalone empty states glassy, and always keep the scoped override in `styles/glass-customizer.css` so empty states blend inside glass tables without an opaque white box:
   ```css
   [data-slot="table"] [data-slot="empty"] {
     background: transparent !important;
     -webkit-backdrop-filter: none;
     backdrop-filter: none;
     border: none !important;
     box-shadow: none;
   }
   ```
5. **Default theme tone flash & hydration warnings:**
   - Do **not** hardcode `glass-tone-light` on `<html>` when the default preset is dark; keep `:root` tokens matched to the default preset.
   - Keep `data-scroll-behavior="smooth"` on `<html>` and `suppressHydrationWarning` on `<html>`/`<body>` to prevent Next.js smooth-scroll and extension hydration warnings.
6. **Full-width layout & spacing rhythm:** Use `w-full` (not `max-w-7xl mx-auto`) across `ThemeShell` and skeletons so content aligns edge-to-edge with `AppHeader`. Standardize vertical card/section rhythm on `gap-4` / `space-y-4`.
7. **Per-route skeletons (never central regex switch):**
   - Root `app/loading.tsx` **must return `null`**.
   - Never build a client-side `usePathname()` + regex `route-skeleton.tsx` switcher.
   - Give every route segment its own native Next.js `loading.tsx` importing the matching skeleton from `@skeleton`.
8. **Standardized CRUD & table UX:**
   - Place Search + compact `+` icon button (`variant="outline" size="icon"` + `Tooltip`) in `PageHeader` `action` slot.
   - Render flat glassy `<Table>` directly (no heavy outer `<Card>` wrapper).
   - Keep `<TableHeader>` visible while loading using 3-state `<TableBody>`: `TableLoadingRows` -> `TableEmptyRow` -> data rows.
   - Render `<DataTablePagination />` below the table (auto-hides when `total === 0`), supporting standard `{ items, total, page, page_size, total_pages }` responses.
   - Place Add/Edit forms inside glassy `@ui` `<Dialog>` and destructive confirmations inside `@shared` `<ConfirmDeleteDialog>` (never `window.confirm` / `window.alert`).
9. **Form field alignment & validation:**
   - Always wrap `<Label>` + `<Input>` / `<SelectTrigger>` in `flex flex-col gap-1.5` (never `space-y-1.5`, which misaligns `<SelectTrigger>` vs `<Input>`).
   - Always use `noValidate` on `<form>` with React Hook Form + Zod schemas from `@schemas`, inline error messages, `aria-invalid`, disabled submit while pending, toast feedback, and reset controls.

---

## 7. Animation & Motion Standards (`motion/react`)

- Wrap root in `<MotionConfig reducedMotion="user">` + `<LazyMotion features={domAnimation} strict>` inside `AppProviders`.
- Always import `m` (never the full `motion` object) inside client components.
- Pure TS easing/spring/viewport presets live in `lib/animations/motion-presets.ts` (`@animations`).
- Reusable wrappers live in `components/shared/motion-primitives.tsx` and `components/shared/advanced-motion.tsx` (`SpotlightSurface`, `TiltCard`, `CountUpNumber`, `MagneticButton`).
- CSS keyframes, `.glass-gradient-flow`, `.glass-spotlight`, tactile button/tab/sidebar ripples, and `@media (prefers-reduced-motion: reduce)` live in `styles/glass-transitions.css`.
- AI chatbot motion primitives (`TextShimmer`, `TypingWave`, `StreamingCaret`, `VoiceWaveform`, message pop-in, tool-call status motion) live in `components/ai/`.
- Never put `motion` inside `components/ui/*` or `components/ui-skeleton/*`.
- Animate only GPU-composited properties (`transform`, `opacity`); never animate `backdrop-filter`, `width`, `height`, `top`, or `left`.

---

## 8. React, Data Fetching, Code Hygiene & Banned AI Patterns

- **Target under ~250-300 lines** per component file; split cleanly into focused domain modules without over-fragmenting trivial snippets.
- **Strict TypeScript:** Never use `any`; use `unknown` + narrowing or `z.infer<typeof schema>`.
- **Derived state first:** Compute derived values during render (or `useMemo` when genuinely expensive). Never mirror props into `useState` + `useEffect`.
- **Use `useSyncExternalStore` for browser snapshots:** Follow `hooks/use-mobile.ts`.
- **`useEffect` only for external systems:** CSS vars, `glass-tone-light` class, event listeners, timers, WebSockets, `URL.createObjectURL` - always with deterministic cleanup.
- **Centralized TanStack Query hooks:** Keep `useQuery` / `useMutation` inside `hooks/use-*.ts` with typed query key factories (avoid inline magic string keys inside feature components). Use conditional `refetchInterval` so polling stops automatically when async jobs reach terminal states.
- **Client HTTP calls:** Always go through `@api` (`http-client.ts`) inside domain `*.api.ts` files. Never call raw `fetch()` in UI components, and never fetch data in `useEffect` when a Server Component or TanStack Query hook applies. Handle `ApiError` safely and show feedback via `sonner` `toast.error(...)`.
- **Major-version API checks:** Recharts `v3`, TanStack Table `v9`, and Zod `v4` have breaking changes from older examples; check installed types in `node_modules/` before using unfamiliar APIs.
- **Navigation & inline styles:** Use `next/link` for internal routes. Use Tailwind classes for all static styling; reserve inline `style={{ ... }}` strictly for runtime-dynamic values (CSS variables like `--mx`/`--my`, motion values, or dynamic theme/chart config).
- **Tailwind CSS v4 hygiene:** Use canonical Tailwind v4 utility syntax (e.g., `bg-linear-to-r`, `rounded-(--glass-radius)`, numeric spacing utilities like `w-17.5` / `max-w-45`) and keep ESLint at 0 warnings.
- **Accessibility:** Prefer native `<button>`/`<Link>` (use `@ui` `<Button>` instead of raw `<button>` outside `components/ui/`), add explicit `aria-label` to icon-only controls, support keyboard shortcuts (`Escape`, `Ctrl+K`, `Ctrl+B`), maintain readable contrast in both dark and `glass-tone-light` modes, and mark decorative backdrops `aria-hidden="true"` + `pointer-events-none`.
- **Security:**
  - `app/api/glass-css/route.ts` MUST stay dev-only (`403`), JSON parse guard (`400`), Zod validation (`400`), payload limit (`<= 100_000` bytes, `413`), and fixed write target.
  - Never store secrets/tokens in `localStorage`, `sessionStorage`, URLs, or client bundles.
  - Never pass untrusted or AI-generated content to `dangerouslySetInnerHTML`.
- **Comments & Copy (Strict):**
  - **Never** write AI-generated filler comments, decorative section banners (`// ===== HELPERS =====`), or comments that narrate what the code visibly does.
  - **Never** use em-dashes (HTML entity `&#8212;` / Unicode U+2014) or emojis in code, comments, UI copy, labels, toast messages, or docs. Use a plain hyphen (`-`), colon (`:`), or write a shorter sentence instead.
  - Write comments only when they add real context (why a workaround, lifecycle rule, or edge case exists), in a concise, natural, human tone.
- **Code Readability (Strict):**
  - Prefer clear, self-documenting function and variable names over comments explaining confusing logic.
  - Prefer early returns and guard clauses over deep `if/else` nesting; keep functions focused on one clear job.
  - Avoid clever one-liners, nested ternaries, redundant wrapper functions, and premature abstractions for single-use code.
  - Keep imports grouped cleanly by barrel alias, with zero unused variables, props, parameters, or dead branches.
- **Banned AI-Generated Patterns (Codebase-Level):**
  - **Generic naming:** Never use `data2`, `res`, `temp`, `obj`, `info`, `itemList`, `helper`, `processData`, or `handleStuff`. Always name by business meaning.
  - **Dead or speculative code:** No commented-out JSX/code, unused imports/types/props, speculative `TODO`s, placeholder mock text inside live screens, or over-fragmented single-use wrappers.
  - **Silent catch or fake data:** Never write empty `catch {}` blocks, silently swallow API errors, or fall back to fake hardcoded metrics/rows when a backend request fails.
  - **Native browser shortcuts:** Do not use HTML5 form validation (`required`, `minLength`, `type="email"` popups); use `noValidate` + Zod schemas (`@schemas`). Prefer `@shared` `<ConfirmDeleteDialog>` or `@ui` `<AlertDialog>` over `window.confirm` / `window.alert`.
  - **Bypassing shared UI:** Never add raw `<select>`, raw `<button>`, or duplicate inline dropdown/pagination styles where `@ui`, `@ui-cards`, or `DataTablePagination` already exist.
  - **Hallucinated APIs or fake verification:** Never invent backend fields/endpoints/packages, and never claim `tsc`, `eslint`, `format:check`, or `build` passed unless you actually ran them.
  - **Unscoped refactors:** Do not rewrite unrelated files, change formatting outside your diff, or remove existing shared components in `components/`.

---

## 9. Verification & Standard Task Workflow

Run inside `glasskit-ui/`:

```powershell
npx tsc --noEmit
npm run lint
npm run format:check
npm run build
```

### Standard 4-Step Workflow

1. **Understand:** Check `git status`, `package.json`, `tsconfig.json`, `components.json`, and relevant docs under `node_modules/next/dist/docs/`.
2. **Plan:** Keep `app/` routes thin with per-route `loading.tsx`, reuse `@ui` / `@ui-cards` / `@shared` / `@skeleton` / `@hooks` / `@api`, and confirm auth/guard/theme behavior.
3. **Implement & Self-Review:** Follow grouped barrel aliases, strict typing, `flex flex-col gap-1.5` form fields, Zod validation, safe rendering, and clean `useEffect` cleanup.
4. **Verify & Report:** Review `git diff` to remove unused imports, leftover temp files, or unintended edits. Run the checks above (`npm run verify` and `format:check` on touched files, never reformat unrelated files outside your diff) and report changed files, exact command results, and any unverified items honestly.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
