<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` - verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md - Arium Networks Frontend Engineering Standards

These instructions apply to all AI agents and developers working inside `frontend/`. Read and follow them before creating, editing, moving, or deleting frontend files.

**Primary objective:** Write code that is readable, predictable, modular, secure, accessible, and maintainable. Optimize for thoughtful engineering and long-term ownership - not merely code that looks human-written.

---

## 1. Stack, Dependencies, and Version Awareness

Frontend for the Arium AI-assisted electricity pole inspection platform:

- Next.js 16 (App Router) & React 19
- TypeScript (`strict: true`)
- Tailwind CSS v4 (`app/globals.css`)
- shadcn/ui (`base-nova` style) + Lucide icons
- TanStack Query v5 for server state
- React Hook Form + Zod (`@hookform/resolvers`) for forms
- Framer Motion, Recharts, and `@googlemaps/js-api-loader`
- FastAPI backend under `/api/v1` (plus Next.js route handlers such as `app/api/streetview/route.ts` where server proxying is needed)

**Dependency & version rules:**

- Use `npm` and the existing `package-lock.json` (never introduce a second lockfile).
- Respect installed dependency versions in `frontend/package.json`; verify APIs against the installed package rather than assuming older Next.js, React, or TanStack Query patterns.
- Before writing Next.js-specific code, inspect the relevant guide under `node_modules/next/dist/docs/` (relative to `frontend/`).
- Do not add another UI library, state manager, styling framework, or duplicate dependency, and do not upgrade packages merely for convenience without approval.

---

## 2. Mandatory Pre-Coding Inspection & Reuse

Inspect the actual repository before editing - never rely solely on memory, summaries, or assumptions.

1. Check `git status` and diffs first; preserve existing user changes and avoid unrelated edits.
2. Inspect `frontend/package.json`, `frontend/tsconfig.json`, and `frontend/components.json` before adding imports or dependencies.
3. Inspect the target feature, neighboring components, and backend schemas/OpenAPI contracts (if data shapes change).
4. Search existing modules before creating anything new:
   - `@hooks/*` (domain query hooks, key factories, `useDebounce`)
   - `@api/*` (typed endpoint modules)
   - `@lib/*` (`api/client.ts`, `api/errors.ts`, `api/query-client.ts`, `config/env.ts`, `constants/*`, `maps/google-maps.ts`, `utils.ts`)
   - `@components/shared/*` (`AuthenticatedImage`, `PageHeader`, `StatusBadge`, `select-option-label`, etc.)
   - `@ui/*`, `@schemas/*`, `@app-types/*`

**Reuse before creating:** Never write a competing debounce hook, date/time formatter, API error parser, query key factory, invalidation helper, status metadata map, image loader, or validation schema when one already exists. Extend an existing module cleanly if needed.

---

## 3. Mandatory Import Aliases

Verify aliases against `frontend/tsconfig.json` and `frontend/components.json`:

| Alias           | Target            | Purpose                                               |
| --------------- | ----------------- | ----------------------------------------------------- |
| `@ui/*`         | `components/ui/*` | All shadcn/ui primitives (mandatory)                  |
| `@components/*` | `components/*`    | `components/shared/*` and `components/ui-skeleton/*`  |
| `@features/*`   | `features/*`      | Feature UI modules                                    |
| `@hooks/*`      | `hooks/*`         | TanStack Query hooks, key factories, and shared hooks |
| `@api/*`        | `api/*`           | Typed HTTP endpoint functions                         |
| `@lib/*`        | `lib/*`           | API client, errors, config, constants, maps, `utils`  |
| `@schemas/*`    | `schemas/*`       | Zod validation schemas                                |
| `@app-types/*`  | `types/*`         | Shared TypeScript domain and API types                |
| `@providers/*`  | `providers/*`     | Application-level providers                           |

```tsx
// Correct
import { Button } from "@ui/button";
import { PageHeader } from "@components/shared/page-header";
import { useSubmissions } from "@hooks/use-submissions";
import { formatDateTime } from "@lib/utils";

// Prohibited
import { Button } from "@/components/ui/button";
import { Button } from "@/ui/button";
import { PageHeader } from "@/components/shared/page-header";
```

- Never use `@/*` (it is not configured in `tsconfig.json`).
- Never import shadcn/ui primitives via `@/ui/*`, `@/components/ui/*`, or relative paths.
- Use relative imports (`./...`) only for tightly coupled files inside the same `features/<feature>/` folder.

---

## 4. Architecture, Routes, and Layer Boundaries

Preserve the established top-level structure - do not reorganize into a different folder layout unless explicitly requested:

```text
frontend/
├── api/                     # Pure typed endpoint functions (*.api.ts)
├── app/                     # App Router routes, layouts, loading/error/not-found, route handlers
│   ├── (auth)/              # /login, /signup
│   ├── (dashboard)/         # Protected app routes (listed below)
│   └── api/streetview/      # Next.js server proxy route handler
├── components/
│   ├── ui/                  # shadcn/ui primitives (@ui/*)
│   ├── shared/              # Cross-feature reusable components
│   └── ui-skeleton/         # Shared loading skeletons
├── features/                # Domain UI grouped by feature (analytics, auth, dashboard, images, inspections, poles, submissions, users)
├── hooks/                   # TanStack Query hooks, query key factories, and shared hooks
├── lib/                     # api/, config/, constants/, maps/, utils.ts
├── providers/               # app-providers.tsx
├── schemas/                 # Zod schemas (*.schema.ts)
└── types/                   # Domain & API types (*.types.ts, api.ts, common.ts)
```

### Verified Application Routes

- Root/Auth: `/` (redirects to `/dashboard`), `/login`, `/signup`
- Dashboard: `/dashboard`, `/inspections`, `/submissions`, `/submissions/new`, `/submissions/[submissionId]`, `/submissions/[submissionId]/images/[imageId]`, `/map-view`, `/analytics`, `/users`, `/profile`
- API route handler: `/api/streetview` (`app/api/streetview/route.ts`)

### Default Data Flow & Ownership

`app/ (route)` → `features/ (UI)` → `hooks/ (TanStack Query)` → `api/ (typed endpoint)` → `lib/api/client.ts`

- **`app/`:** Thin route definitions, layouts, and `loading.tsx` / `error.tsx` / `not-found.tsx` boundaries. Prefer Server Components by default; place `"use client"` only at the smallest practical interactive boundary and keep server-only dependencies out of client bundles. Do not dump large UI trees or business logic into `page.tsx`.
- **`features/`:** Feature UI and composition. Consume hooks from `@hooks/*`. Do not import `@api/*` directly, call raw `fetch()`, or write ad-hoc `useQuery`/`useMutation` calls that bypass domain hooks.
- **`components/shared/`:** Genuinely cross-feature UI components configurable via clean props; must respect the same data/API layer boundaries.
- **`hooks/`:** TanStack Query queries/mutations, query key factories, cache invalidation, and meaningful reusable client behavior. Avoid trivial one-expression wrapper hooks.
- **`api/`:** Typed functions calling `apiRequest` or `apiFetchBlob` from `@lib/api/client`. Zero React imports, component state, toasts, or router calls.
- **`lib/`:** Pure cross-feature helpers, API infrastructure, constants, config, and maps helpers. Never turn `lib/` into a dumping ground for feature-specific logic.

**Intentional exceptions:** Next.js route handlers, server components, and documented infrastructure paths may require different execution flows. Exceptions must be deliberate, secure, and consistent with the codebase - never bypass architecture merely for convenience.

---

## 5. Human-Readable Code and Component Design

Write code as an experienced engineer would design, review, and maintain it.

### Single Responsibility & Size Discipline

- Target **under ~250–300 lines** per component file as a maintainability guideline (not a rigid rule).
- Split files when they mix unrelated concerns such as:
  - Data fetching + complex rendering
  - Business rules + DOM/observer/ResizeObserver math
  - Google Maps lifecycle + unrelated page/filter state
  - Blob URL lifecycle + lightbox portals + heavy JSX
- Extract cohesive sub-components and dedicated hooks (e.g., `useBlobImageUrl`, `MapFilterBar`) when it improves clarity, testability, or reuse.
- Do not over-fragment trivial 10-line JSX snippets into separate files or create one-line wrapper abstractions.

### Composition, Naming, and Readability

```tsx
function SubmissionsList() {
  const { data, isLoading, error } = useSubmissions();

  if (isLoading) return <TableSkeleton rows={5} columns={/* ... */} />;
  if (error) return <ErrorState error={error} />;

  return (
    <section className="space-y-6">
      <SubmissionsToolbar />
      <SubmissionsTable submissions={data?.items ?? []} />
    </section>
  );
}
```

_(Illustrative composition - always match actual repository types and props.)_

- **Naming:** Use domain-specific names (`poleFindings`, `obstructionSeverity`, `isSubmissionReady`, `invalidatePoleQueries`). Avoid filler names (`data2`, `tempObj`, `handleStuff`, `helper`, `processEverything`).
- **Control flow:** Prefer early returns and shallow nesting over 4-level nested ternaries.
- **Declarative JSX:** Move non-trivial calculations and filtering out of JSX.
- **Strict TypeScript:** Never use `any`; use `unknown` and narrow it, or infer from Zod (`z.infer<typeof schema>`) and backend schemas.
- **Zero clutter:** No dead code, unused imports, commented-out JSX, debug `console.log`s, or unnecessary boolean coercion.

---

## 6. React, State, and TanStack Query Standards

### State & `useEffect` Hygiene

- **Derived state first:** Compute derived values during render from props, query data, form values, or URL params. Never mirror authoritative data into `useState` + `useEffect` unless a distinct editing workflow requires local draft state.
- **Use library async state directly:** Rely on TanStack Query (`isPending`, `isLoading`, `isFetching`, `error`, `data`) and React Hook Form (`formState.isSubmitting`) instead of duplicating parallel `isUploading` or `submitError` flags unless tracking a genuinely distinct multi-step UI state.
- **`useEffect` only for external systems:** Browser listeners, `ResizeObserver`, Google Maps, timers/subscriptions, and `URL.createObjectURL` - always with deterministic cleanup (`return () => ...`).

### TanStack Query & API Client

- **Query key factories:** Always use the domain key factories (`submissionKeys`, `poleKeys`, `analysisKeys`, `imageKeys`, `inspectionKeys`, `userKeys`, `authKeys` - verify actual exports) and include all relevant query parameters in keys. Never hardcode raw arrays like `["analytics"]` or `["images"]` when a factory exists.
- **Factor shared invalidations:** When multiple mutations in a domain invalidate the same keys, extract a local helper rather than copy-pasting `invalidateQueries` blocks:

```tsx
function invalidatePoleQueries(queryClient: QueryClient, imageId: string) {
  return Promise.all([
    queryClient.invalidateQueries({ queryKey: poleKeys.byImage(imageId) }),
    queryClient.invalidateQueries({ queryKey: inspectionKeys.all }),
    queryClient.invalidateQueries({ queryKey: submissionKeys.all }),
  ]);
}
```

- **Centralized HTTP client (`lib/api/client.ts`):** Reuse `apiRequest` and `apiFetchBlob`. Never create another `fetch` wrapper or alter CSRF (`arium_csrf_token` / `X-CSRF-Token`), `credentials: "include"`, single-flight `/auth/refresh`, or `401` retry logic without verifying concurrency and security constraints.
- **Errors:** Reuse `ApiError`, `isApiError`, and `parseApiErrorResponse` from `@lib/api/errors`. Never swallow errors silently or leak sensitive server details.

---

## 7. UI, Forms, Accessibility, and Security

### UI & shadcn/ui

- Check `components/ui/` before adding primitives. Install missing shadcn components from `frontend/` via:
  ```bash
  npx shadcn@latest add <component>
  ```
  Verify generated imports use `@ui/<component>`.
- Preserve the existing glassmorphism / midnight / teal design language, Tailwind v4 tokens (`app/globals.css`), and light/dark themes.
- Use `AuthenticatedImage` (`@components/shared/authenticated-image`) for protected inspection images - never raw unauthenticated backend URLs.

### Accessibility

- Prefer native `<button>` and `<Link>` over clickable `<div>` elements; when custom interactive containers are unavoidable, include `role`, `tabIndex={0}`, `aria-label`, and `Enter`/`Space` handling.
- Support keyboard navigation (`Escape`, gallery arrow keys), restore `document.body.style.overflow` on modal close, respect reduced motion, and never convey status by color alone.

### Forms & Validation

- Use React Hook Form + Zod (`schemas/*.schema.ts`). Reuse schemas, infer types with `z.infer`, disable submit controls during submission to prevent double submits, and align client constraints with authoritative backend validation.

### Security

- Backend authorization is authoritative; frontend guards (`AuthGuard`, `GuestGuard`, role checks) are UX only.
- Never store access tokens, refresh tokens, or passwords in `localStorage`, `sessionStorage`, or URLs.
- Never expose private keys, secrets, or server-only credentials to client code. Treat values configured through `next.config.ts` `env` as client-exposable when referenced by browser code. Only explicitly public, non-sensitive configuration may be exposed to the browser; keep sensitive configuration server-side and access it only from server-only modules.
- Never pass AI-generated or untrusted content to `dangerouslySetInnerHTML`.
- Follow existing Google Maps key (`lib/maps/google-maps.ts`) and Street View server proxy (`app/api/streetview/route.ts`) patterns.

---

## 8. Arium Product and Domain Rules

- Users and admins can create submissions, upload local images or capture Street View images, and run AI analysis.
- Each image has its own persisted analysis job; one image may contain multiple detected poles (`PoleDetection`).
- Analysis runs asynchronously on the backend and persists across reloads. Poll active jobs (`QUEUED` / `PROCESSING`) at ~2-second intervals and stop polling on terminal states.
- Keep AI-estimated values visually distinct from human-verified/corrected values.
- Display unknown/unavailable when evidence is insufficient; never fabricate measurements.
- `CLEAR` means no obstruction was detected in the supplied image - it is not a certified electrical clearance determination.
- Do not assume the same physical pole can be matched across separate images.
- Admins retain full submission/inspection capabilities alongside `/users` management.

---

## 9. Comments, Verification, and Workflow

### Comments

Explain **why**, never narrate **what** the code visibly does. Keep comments for non-obvious constraints (e.g., why `refreshPromise` deduplicates concurrent `401` refreshes or why `crypto.randomUUID` needs an HTTP fallback). Never leave decorative section banners, tutorial prose, or fake TODOs.

### Verification Commands

Run from `frontend/` using the scripts defined in `frontend/package.json` (`dev`, `build`, `start`, `lint`, `format`, `format:check`):

```bash
npm run lint
npx tsc --noEmit
```

Also run `npm run build` when changing routes, `next.config.ts`, or server/client boundaries, and `npm run format:check` when formatting consistency matters. Note: no automated unit/E2E test runner is currently configured in `frontend/package.json` - do not invent test commands or claim unrun checks passed. If a check fails, inspect the output, fix issues caused by your change without touching unrelated code, and report exact outcomes honestly.

### Standard Task Workflow

1. **Understand & Plan:** Read `AGENTS.md`, check `git status`, inspect target files + `@hooks/*`/`@api/*`/`@lib/*`, verify backend contracts if needed, and choose the smallest clean change.
2. **Implement & Self-Review:** Follow strict layering, reuse existing helpers, keep components focused, and inspect the full diff for prohibited aliases (`@/ui/`, `@/components/ui/`, `@/`), duplicated logic, hardcoded query keys, or dead code.
3. **Verify & Report:** Run `npm run lint` and `npx tsc --noEmit` (plus `npm run build` when applicable), and report implemented changes, reused modules, verified command outputs, and any remaining limitations. Never rewrite working code or alter product behavior without a concrete reason, and never fabricate types, backend contracts, or results.
