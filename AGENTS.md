<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` - verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md - glasskit-ui Engineering Standards

These instructions apply to all AI agents and developers working inside `glasskit-ui/`. Read and follow them strictly before creating, editing, moving, or deleting any file.

**Primary objective:** Write code that is readable, predictable, modular, secure, accessible, and maintainable. Optimize for thoughtful engineering and long-term ownership - not merely code that looks human-written.

---

## 1. Stack, Dependencies, and Version Awareness

`glasskit-ui` is a Next.js App Router showcase and live `css.glass`-compatible glassmorphism theming workbench for `shadcn/ui` and AI UI components:

- Next.js `16.5.3` (App Router, `cacheComponents: true`, `partialPrefetching: true`, Turbopack with `@tailwindcss/turbopack`)
- React `19.3.1` & `react-dom` `19.3.1`
- TypeScript `^5` (`strict: true`)
- Tailwind CSS `4.3.3` (`app/globals.css`) + `tw-animate-css`
- `shadcn/ui` (`new-york` style, `rsc: true`, `baseColor: "neutral"`, `cssVariables: true`, `iconLibrary: "lucide"`) built on `radix-ui`
- Lucide icons (`lucide-react`), `sonner` (toasts), `class-variance-authority`, `clsx`, `tailwind-merge`
- Installed UI/utility libraries: React Hook Form + Zod (`@hookform/resolvers`), Recharts, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-resizable-panels`, `vaul`, and `ai`
- Next.js Route Handler: `app/api/glass-css/route.ts` (development-only writer for `styles/glass-customizer.css`)

**Dependency & version rules:**

- Use `npm` and the existing `package-lock.json` (never introduce a second lockfile).
- Respect installed dependency versions in `package.json`; verify APIs against the installed package rather than assuming older Next.js, React, Radix, Tailwind, or Zod patterns.
- Before writing Next.js-specific code, inspect the relevant guide under `node_modules/next/dist/docs/`.
- Do not add another UI library, state manager, styling framework, or duplicate dependency, and do not upgrade packages merely for convenience without approval.
- Do not assume packages that are not installed (e.g., TanStack Query, Framer Motion, external state stores, or an external backend) exist in this repo.

---

## 2. Mandatory Pre-Coding Inspection & Reuse

Inspect the actual repository before editing - never rely solely on memory, summaries, or assumptions.

1. Check `git status` and diffs first; preserve existing user changes and avoid unrelated edits.
2. Inspect `package.json`, `tsconfig.json`, and `components.json` before adding imports or dependencies.
3. Inspect the target file, neighboring components, and `styles/glass-customizer.css` if styling, tokens, or surfaces change.
4. Search existing modules before creating anything new:
   - `@lib/utils` (`cn`)
   - `@hooks/use-mobile` (`useIsMobile`)
   - `@components/customizer/glass-css-generator` (`GlassConfig`, `BackdropTheme`, `DEFAULT_GLASS_CONFIG`, `hexToRgbTriplet`, `rgbTripletToHex`, `applyGlassConfigToDocument`, `generateGlassCss`, `generateFullStylesheetCss`)
   - `@components/customizer/glass-presets` (`GlassPreset`, `GLASS_PRESETS`, `BACKDROP_OPTIONS`)
   - `@ui/*` (existing `shadcn/ui` primitives)
   - `@components/ai/*` (`AIMessage`, `AIPromptInput`, `AIToolCall`)
   - `@components/layout/*` (`AppShell`, `AppSidebar`, `AppHeader`, `SHOWCASE_CATEGORIES`)

**Reuse before creating:** Never write a competing `cn()` helper, mobile breakpoint hook, hex/RGB converter, glass CSS token generator, preset list, toast wrapper, or duplicate UI primitive when one already exists. Extend an existing module cleanly if needed.

---

## 3. Mandatory Import Aliases

Keep `tsconfig.json` and `components.json` configured with these exact aliases (no `@/*` catch-all):

| Alias           | Target            | Purpose                                     |
| --------------- | ----------------- | ------------------------------------------- |
| `@ui/*`         | `components/ui/*` | All `shadcn/ui` primitives (mandatory)      |
| `@components/*` | `components/*`    | Layout, customizer, showcase, AI components |
| `@hooks/*`      | `hooks/*`         | Shared client hooks (`useIsMobile`, etc.)   |
| `@lib/*`        | `lib/*`           | Pure cross-component utilities (`cn`, etc.) |

```tsx
// Correct
import { Button } from "@ui/button";
import { GlassCustomizerTool } from "@components/customizer/glass-customizer-tool";
import { useIsMobile } from "@hooks/use-mobile";
import { cn } from "@lib/utils";

// Prohibited
import { Button } from "@/components/ui/button";
import { Button } from "@/ui/button";
import { GlassCustomizerTool } from "@/components/customizer/glass-customizer-tool";
import { cn } from "@/lib/utils";
import { Button } from "../../../components/ui/button";
```

- Never use `@/*`, `@/ui/*`, `@/components/*`, `@/components/ui/*`, `@/hooks/*`, or `@/lib/*`.
- Never import `shadcn/ui` primitives via `@/ui/*`, `@/components/ui/*`, or relative paths.
- Never invent unconfigured aliases unless explicitly added to `tsconfig.json` and `components.json`.
- Use relative imports (`./...`) only for tightly coupled files inside the same subfolder (for example, `components/layout/app-shell.tsx` importing `./app-sidebar` or `components/customizer/glass-customizer-tool.tsx` importing `./glass-presets`).

---

## 4. Architecture, Routes, and Layer Boundaries

Preserve the established top-level structure - do not reorganize into a different folder layout unless explicitly requested:

```text
glasskit-ui/
├── app/
│   ├── api/
│   │   └── glass-css/
│   │       └── route.ts             # Dev-only API handler writing styles/glass-customizer.css
│   ├── favicon.ico
│   ├── globals.css                  # Tailwind v4 + shadcn base tokens + glass-tone-light
│   ├── layout.tsx                   # Root layout: imports globals.css then styles/glass-customizer.css
│   └── page.tsx                     # Thin entry route rendering <AppShell />
├── components/
│   ├── ai/                          # AI UI primitives (ai-message, ai-prompt-input, ai-tool-call)
│   ├── customizer/                  # Glass customizer UI, presets, and CSS token generator
│   ├── layout/                      # Application shell (app-shell, app-sidebar, app-header)
│   ├── showcase/                    # Component gallery (component-registry, ai-components-section)
│   └── ui/                          # shadcn/ui primitives (@ui/*, style: new-york)
├── docs/                            # Implementation plans and project documentation
├── hooks/                           # Shared reusable React hooks (@hooks/*, use-mobile.ts)
├── lib/                             # Pure shared utilities (@lib/*, utils.ts)
└── styles/
    └── glass-customizer.css         # Single source of truth for glass tokens & surface rules
```

### Verified Application Routes

- `/` (`app/page.tsx`) - Glassmorphism component workbench and live showcase
- `/api/glass-css` (`app/api/glass-css/route.ts`) - `POST` endpoint (development-only) to persist generated CSS to `styles/glass-customizer.css`

### Layer Ownership & Rules

- **`app/`:** Thin route definitions, root layout, metadata, and route handlers. Prefer Server Components by default; place `"use client"` only at the smallest practical interactive boundary and keep server-only APIs (`node:fs`, `node:path`, etc.) strictly out of client bundles. Do not dump large UI trees or business logic into `page.tsx`.
- **`components/layout/`:** Shell composition (`SidebarProvider`, `AppSidebar`, `AppHeader`, backdrop, customizer `Sheet`). Keep shared workbench state minimal and lifted only as high as needed.
- **`components/customizer/`:** Live glass controls, preset definitions, and pure CSS generation logic. Keep CSS/color math in `glass-css-generator.ts` (zero React imports or DOM side effects except the explicitly named `applyGlassConfigToDocument`).
- **`components/showcase/`:** Categorized live previews of installed `shadcn/ui` and AI components. Do not duplicate customizer logic or hardcode competing glass tokens here.
- **`components/ai/`:** Reusable AI presentation primitives (`AIMessage`, `AIPromptInput`, `AIToolCall`) consuming `data-glass-surface` hooks and shared UI primitives.
- **`components/ui/`:** Installed `shadcn/ui` primitives. Keep them clean and aligned with `shadcn` output; put global glassmorphism overrides in `styles/glass-customizer.css`, not scattered across individual primitive files.
- **`hooks/`:** Meaningful reusable client hooks (e.g., `useIsMobile` via `useSyncExternalStore`). Avoid trivial one-expression wrapper hooks.
- **`lib/`:** Pure cross-component helpers (`cn`). Never turn `lib/` into a dumping ground for showcase- or customizer-specific logic.
- **`styles/glass-customizer.css`:** Single source of truth for all glassmorphism tokens, surface bindings, and `.glass-backdrop` themes. Import it **after** `app/globals.css` in `app/layout.tsx`.

**Intentional exceptions:** Next.js route handlers, Server Components, and documented tooling paths may require different execution flows. Exceptions must be deliberate, secure, and consistent with the codebase - never bypass architecture merely for convenience.

---

## 5. Human-Readable Code and Component Design

Write code as an experienced engineer would design, review, and maintain it.

### Single Responsibility & Size Discipline

- Target **under ~250–300 lines** per component file as a maintainability guideline (not a rigid rule).
- Existing large files (such as `components/showcase/component-registry.tsx` and `components/customizer/glass-customizer-tool.tsx`) must not grow unchecked - extract cohesive section modules or sub-components when making substantial additions.
- Split files when they mix unrelated concerns such as:
  - CSS generation / color math + interactive slider UI
  - Layout chrome + unrelated showcase preview data
  - Blob/download/clipboard side effects + heavy JSX
  - Multiple unrelated showcase categories in a single oversized render block
- Do not over-fragment trivial 10-line JSX snippets into separate files or create one-line wrapper abstractions.

### Composition, Naming, and Readability

```tsx
function GlassPresetStrip({
  presets,
  onSelect,
}: {
  presets: GlassPreset[];
  onSelect: (preset: GlassPreset) => void;
}) {
  if (presets.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {presets.map((preset) => (
        <Button key={preset.id} variant="outline" size="sm" onClick={() => onSelect(preset)}>
          {preset.name}
        </Button>
      ))}
    </div>
  );
}
```

_(Illustrative composition - always match actual repository types and props.)_

- **Naming:** Use domain-specific names (`glassConfig`, `backdropTheme`, `applyGlassConfigToDocument`, `handleApplyPreset`, `visibleSections`). Avoid filler names (`data2`, `tempObj`, `handleStuff`, `helper`, `processEverything`).
- **Control flow:** Prefer early returns and shallow nesting over 4-level nested ternaries.
- **Declarative JSX:** Move non-trivial calculations, filtering, and CSS formatting out of JSX.
- **Strict TypeScript:** Never use `any`; use `unknown` and narrow it, or infer types with `z.infer<typeof schema>` where Zod schemas are used.
- **Zero clutter:** No dead code, unused imports, commented-out JSX, debug `console.log`s, or unnecessary boolean coercion.

---

## 6. React, State, and Browser Side-Effect Hygiene

### State & `useEffect` Hygiene

- **Derived state first:** Compute derived values during render (or with `useMemo` when genuinely expensive) from props and state - e.g., `hexColor` and `generatedCss` in `GlassCustomizerTool`. Never mirror authoritative props or config into `useState` + `useEffect`.
- **Use `useSyncExternalStore` for external browser snapshots:** Follow `hooks/use-mobile.ts` (`useIsMobile`) for `matchMedia`/viewport subscriptions instead of ad-hoc `useState` + `useEffect`.
- **`useEffect` only for external systems:** Document CSS variables (`applyGlassConfigToDocument`), root class toggles (`glass-tone-light`), browser listeners, `ResizeObserver`, timers, and `URL.createObjectURL` - always with deterministic cleanup (`return () => ...`). Clean up timers (e.g., clipboard `copied` timeout) if a component can unmount while pending.
- **Avoid redundant state:** Track genuinely distinct UI flags (e.g., `copied`, `saving`) without duplicating state that can be computed directly from existing props or library state (`formState.isSubmitting` in React Hook Form).

### Client Requests & Error Handling

- Handle `fetch("/api/glass-css", ...)` and clipboard/file operations with explicit error handling: check `res.ok`, parse safely, and surface clear user feedback via `toast.error(...)` from `sonner`.
- Never swallow errors silently or leak internal server stack traces or filesystem paths to the client.
- Always guard browser-only APIs (`window`, `document`, `navigator.clipboard`) appropriately so SSR/prerendering never throws.

---

## 7. UI, Forms, Accessibility, and Security

### UI & `shadcn/ui`

- Check `components/ui/` before adding primitives. Install missing `shadcn/ui` components from the repo root via:
  ```bash
  npx shadcn@latest add <component>
  ```
  Verify generated imports use `@ui/<component>` and `@lib/utils` (replace any `@/components/ui/*` or `@/lib/*` imports emitted by the CLI).
- Preserve the existing glassmorphism design language, Tailwind v4 tokens (`app/globals.css`), master glass stylesheet (`styles/glass-customizer.css`), and both dark and light (`.glass-tone-light`) glass tones.
- Use `cn()` from `@lib/utils` for conditional class merging.
- Ensure decorative layers such as `.glass-backdrop` keep `aria-hidden="true"` and `pointer-events-none`.

### Accessibility

- Prefer native `<button>` and `<Link>` over clickable `<div>` elements; when custom interactive containers are unavoidable, include `role`, `tabIndex={0}`, `aria-label`, and `Enter`/`Space` handling.
- Add explicit `aria-label` attributes to icon-only controls (e.g., Clear search button, icon triggers).
- Support keyboard navigation (`Escape`, menu/dialog/sheet focus trapping via Radix primitives), respect reduced motion, and never convey status or state by color alone.
- Keep foreground/background contrast readable across all backdrops, especially `Daylight Paper` (`.glass-tone-light`).

### Forms & Validation

- For validated forms, use React Hook Form + Zod (`@hookform/resolvers`). Reuse schemas, infer types with `z.infer`, and disable submit controls during submission (`formState.isSubmitting`) to prevent double submits.
- Validate all API route inputs explicitly (e.g., `typeof body.css === "string"`, non-empty check, payload size limit).

### Security

- **`app/api/glass-css/route.ts` MUST stay dev-only:** Never weaken or remove the `process.env.NODE_ENV !== "development"` guard (`403`), JSON parse guard (`400`), string/non-empty validation (`400`), or payload size limit (`413`, `<= 100_000` bytes).
- **Fixed write target only:** Never accept user-supplied file paths or filenames in API routes (prevent path traversal). Only write to the fixed constant `MASTER_CSS_PATH` (`styles/glass-customizer.css`).
- Never store tokens, secrets, or passwords in `localStorage`, `sessionStorage`, or URLs.
- Never expose private keys, secrets, or server-only credentials to client code. Treat values configured through `next.config.ts` `env` as client-exposable when referenced by browser code. Keep sensitive configuration server-side and access it only from server-only modules.
- Never pass AI-generated, user-entered, or untrusted content to `dangerouslySetInnerHTML`.
- Keep the CSS customizer self-hosted: do not embed external iframes, scrape external sites, or fetch remote executable styles.

---

## 8. glasskit-ui Product and Domain Rules

- **Single source of truth:** Every glass token (`--glass-rgb`, `--glass-alpha`, `--glass-blur`, `--glass-outline-alpha`, `--glass-radius`, `--glass-shadow`, computed tokens, and `--radius`) lives in `styles/glass-customizer.css`, imported **after** `app/globals.css` in `app/layout.tsx`.
- **Keep generator & master CSS in sync:** When modifying CSS variable names, surface selectors (`data-slot` / `data-glass-surface`), or `.glass-backdrop[data-theme=...]` definitions, update both `styles/glass-customizer.css` and `generateFullStylesheetCss()` in `components/customizer/glass-css-generator.ts` together so exported/saved CSS matches runtime styling identically.
- **No broken live theming:** Moving any slider or selecting any preset in `GlassCustomizerTool` must update Sidebar, Header, Cards, Inputs, Overlays, and AI components simultaneously via `--glass-*` tokens.
- **Self-hosted `css.glass` generator:** Replicate `css.glass`-compatible tokens locally in TypeScript so the workbench works offline with zero CORS/CSP issues.
- **Real backdrop required:** Never remove `.glass-backdrop` or break `backdrop-filter: blur(...)` layering; `Daylight Paper` must switch tone to `light` so text remains legible.
- **Showcase parity:** When adding, removing, or recategorizing showcased components, update `SHOWCASE_CATEGORIES` counts in `components/layout/app-sidebar.tsx` alongside `components/showcase/component-registry.tsx` (or `components/showcase/ai-components-section.tsx`).
- **Repo naming consistency:** Keep the repository name `glasskit-ui` consistent across `package.json`, `package-lock.json`, metadata (`app/layout.tsx`), UI branding (`app-sidebar.tsx`, `component-registry.tsx`), and docs.
- **Safe dev-only persistence:** Saving CSS to disk is strictly a development workflow; production deployments must keep Save guarded/disabled at the API level.

---

## 9. Strict Do's & Don'ts

### DO

- Check `git status`, diffs, `package.json`, `tsconfig.json`, and `components.json` before editing.
- Read relevant docs in `node_modules/next/dist/docs/` before writing Next.js-specific code.
- Use `@ui/*` for all `shadcn/ui` primitives, `@components/*` for app components, `@hooks/*` for shared hooks, and `@lib/*` for shared utilities.
- Keep `app/page.tsx` and route files thin; prefer Server Components by default.
- Reuse `cn`, `useIsMobile`, `glass-css-generator.ts`, `glass-presets.ts`, and existing `components/ui/*` / `components/ai/*`.
- Keep `styles/glass-customizer.css` and `generateFullStylesheetCss()` 100% synchronized.
- Use strict TypeScript, early returns, domain-specific names, and minimal focused changes.
- Derive state during render; use `useSyncExternalStore` for browser snapshots; clean up `useEffect` subscriptions/timers.
- Keep `aria-label`, keyboard accessibility, and light/dark contrast intact.
- Keep `app/api/glass-css/route.ts` strictly development-only with validation and a fixed output path.
- Run and report exact verification command outcomes honestly.

### DON'T

- Don't remove or alter the auto-generated `<!-- BEGIN:nextjs-agent-rules -->` block.
- Don't add a second lockfile, unapproved dependency, duplicate UI library, or competing helper/utility.
- Don't use `@/*`, `@/ui/*`, `@/components/*`, `@/components/ui/*`, `@/hooks/*`, `@/lib/*`, or relative imports for `components/ui/*`.
- Don't import `node:fs`, `node:path`, or other server-only modules into `"use client"` components.
- Don't scatter hardcoded glassmorphism values across individual `components/ui/*` primitives when `styles/glass-customizer.css` owns them.
- Don't update `styles/glass-customizer.css` without updating `generateFullStylesheetCss()` (or vice versa).
- Don't use `any`, dead code, unused imports, commented-out JSX, debug `console.log`s, or unnecessary boolean coercion.
- Don't mirror props/config into `useState` + `useEffect`, or forget cleanup in effects/object URLs/timers.
- Don't use clickable `<div>` elements where `<button>` or `<Link>` belongs, or convey status by color alone.
- Don't weaken `NODE_ENV === "development"`, payload limits, or path safety in `app/api/glass-css/route.ts`.
- Don't pass untrusted or AI-generated content to `dangerouslySetInnerHTML`.
- Don't swallow errors silently, rewrite working code without a concrete reason, or claim unrun checks passed.

---

## 10. Comments, Verification, and Workflow

### Comments

Explain **why**, never narrate **what** the code visibly does. Keep comments for non-obvious constraints (e.g., why `Daylight Paper` switches foreground tone to `light`, or why overlays use slightly denser alpha for readability). Never leave decorative section banners, tutorial prose, or fake TODOs.

### Verification Commands

Run from the repo root (`glasskit-ui/`) using the scripts defined in `package.json` (`dev`, `build`, `start`, `lint`, `format`, `format:check`):

```bash
npm run lint
npx tsc --noEmit
npm run format:check
```

Also run `npm run build` when changing routes, `next.config.ts`, CSS bundling, or server/client boundaries. Note: no automated unit/E2E test runner is currently configured in `package.json` - do not invent test commands or claim unrun checks passed. If a check fails, inspect the output, fix issues caused by your change without touching unrelated code, and report exact outcomes honestly.

### Standard Task Workflow

1. **Understand & Plan:** Read `AGENTS.md`, check `git status`, inspect target files + `components/customizer/*`, `styles/glass-customizer.css`, `hooks/*`, `lib/*`, and choose the smallest clean change.
2. **Implement & Self-Review:** Follow strict layering, reuse existing helpers, keep components focused, keep `styles/glass-customizer.css` and `glass-css-generator.ts` in sync, and inspect the full diff for prohibited aliases (`@/*`, `@/ui/*`, `@/components/*`, `@/components/ui/*`, `@/hooks/*`, `@/lib/*`), duplicated logic, `any`, dead code, or weakened API guards.
3. **Verify & Report:** Run `npm run lint` and `npx tsc --noEmit` (plus `npm run build` when applicable), and report implemented changes, reused modules, verified command outputs, and any remaining limitations. Never rewrite working code or alter product behavior without a concrete reason, and never fabricate types, APIs, or results.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
