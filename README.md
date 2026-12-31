# glasskit-ui

Next.js App Router glassmorphism theme template and live theming workbench for `shadcn/ui` and AI UI components.

## Stack

- Next.js `16.5.3` (App Router, `cacheComponents: true`, `partialPrefetching: true`, Turbopack)
- React `19.3.1` and TypeScript `^5` (`strict: true`)
- Tailwind CSS `4.3.3` with `tw-animate-css`
- `shadcn/ui` (`new-york`, `radix-ui`, 61 primitives in `components/ui/`)
- React Hook Form + Zod `^4`, TanStack Query `^5`, TanStack Table `^9`
- `motion` (`motion/react` with `LazyMotion` + `domAnimation`), Recharts `v3`, `lucide-react`, `sonner`
- ESLint `^10` (`eslint-config-next`) and Prettier `^3`

## Getting Started

Use `npm` with the committed `package-lock.json`.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Demo Login

The template ships with an `HttpOnly` cookie session flow for previewing authentication and route guards:

- Email: `danish@gmail.com`
- Password: `1234567890`

Both values are prefilled on `/` for quick access. Replace the demo verification logic in `lib/auth/session.ts` with real backend authentication and signed/opaque server sessions before deploying to production.

## Scripts

```bash
npm run dev           # Start Next.js dev server
npm run build         # Production build
npm run start         # Start production server
npm run typecheck     # Run tsc --noEmit
npm run lint          # Run ESLint
npm run verify        # Run typecheck and ESLint
npm run format        # Format codebase with Prettier
npm run format:check  # Check formatting without modifying files
```

## Routes

- `/` - Sign in (`LoginFeature`); redirects to `/dashboard` when signed in
- `/register` - Create account (`RegisterFeature`)
- `/dashboard` - KPI overview and Recharts visualizations
- `/components/[category]` - Component showcase (`actions`, `forms`, `navigation`, `overlays`, `feedback`, `data-display`)
- `/ai/[category]` - AI UI showcase (`inputs`, `chat`, `tool-calling`)
- `/api/auth/{login,register,session,logout}` - `HttpOnly; SameSite=Lax` cookie session BFF handlers
- `/api/glass-css` - Development-only writer for `styles/glass-customizer.css`

## Project Structure

```text
glasskit-ui/
├── app/                     # Thin App Router routes, layouts, per-route loading.tsx, API handlers
├── components/
│   ├── ui/                  # Official shadcn/ui primitives + index.ts (@ui)
│   ├── ui-cards/            # Reusable glass cards + index.ts (@ui-cards)
│   ├── shared/              # Shell, dialogs, pagination, table states, motion + index.ts (@shared)
│   ├── ui-skeleton/         # Per-route pure Tailwind skeletons + index.ts (@skeleton)
│   ├── customizer/          # Glass customizer tool, presets, CSS generator + index.ts (@customizer)
│   ├── ai/                  # AI presentation & motion primitives + index.ts (@ai)
│   ├── providers/           # AppProviders & AuthProvider + index.ts (@providers)
│   └── features/            # Domain feature modules (@features/*)
├── hooks/                   # Reusable client & TanStack Query hooks + index.ts (@hooks)
├── lib/
│   ├── animations/          # Motion presets + index.ts (@animations)
│   ├── api/                 # http-client (single-flight 401 refresh) + *.api.ts + index.ts (@api)
│   ├── auth/                # session.ts (server HttpOnly cookie helpers)
│   ├── config/              # site.ts, navigation.ts + index.ts (@config)
│   ├── data/                # Static typed mock datasets + index.ts (@data, zero JSX)
│   ├── schemas/             # Shared Zod validation schemas + index.ts (@schemas)
│   ├── types/               # Shared TypeScript domain types + index.ts (@app-types)
│   └── utils.ts             # Shared cn helper
├── styles/
│   ├── glass-transitions.css # Keyframes, spotlight, gradient flow, ripples, reduced-motion
│   └── glass-customizer.css  # Single source of truth for glass tokens and surfaces
├── AGENTS.md                # Repository engineering standards
└── docs/                    # Guides and improvement reports
```

## Import Aliases

Import symbols from each barrel folder in a single grouped import. Use relative `./*` imports inside any barrel folder to avoid circular dependencies.

| Alias         | Target                            |
| ------------- | --------------------------------- |
| `@ui`         | `components/ui/index.ts`          |
| `@ui-cards`   | `components/ui-cards/index.ts`    |
| `@shared`     | `components/shared/index.ts`      |
| `@skeleton`   | `components/ui-skeleton/index.ts` |
| `@customizer` | `components/customizer/index.ts`  |
| `@ai`         | `components/ai/index.ts`          |
| `@providers`  | `components/providers/index.ts`   |
| `@hooks`      | `hooks/index.ts`                  |
| `@api`        | `lib/api/index.ts`                |
| `@config`     | `lib/config/index.ts`             |
| `@data`       | `lib/data/index.ts`               |
| `@schemas`    | `lib/schemas/index.ts`            |
| `@app-types`  | `lib/types/index.ts`              |
| `@animations` | `lib/animations/index.ts`         |
| `@features/*` | `components/features/*`           |
| `@lib/*`      | `lib/*`                           |

## Key Conventions

- **Glass CSS:** Keep `styles/glass-customizer.css` synced with `generateFullStylesheetCss()` in `components/customizer/glass-css-generator.ts`. Always place `-webkit-backdrop-filter` before `backdrop-filter`.
- **Skeletons:** Root `app/loading.tsx` returns `null`. Give each route segment its own `loading.tsx` using `@skeleton`.
- **Tables & CRUD:** Use flat glassy `<Table>` with `TableLoadingRows`, `TableEmptyRow`, `DataTablePagination`, and `ConfirmDeleteDialog` from `@shared`.
- **Forms:** Wrap `<Label>` and `<Input>` / `<SelectTrigger>` in `flex flex-col gap-1.5` and validate with `noValidate` + React Hook Form + Zod schemas from `@schemas`.
- **Motion:** Root uses `<MotionConfig reducedMotion="user">` and `<LazyMotion features={domAnimation} strict>`. Always import `m` from `motion/react` (never `motion`).
- **Full Standards:** Read `AGENTS.md` before adding or refactoring code.

## Using This Template in a New Project

1. Update site metadata and branding in `lib/config/site.ts`.
2. Replace demo auth in `lib/auth/session.ts` and `app/api/auth/*` with your real backend auth endpoints.
3. Configure `configureHttpAuth(...)` in `lib/api/auth-session.ts` if your API uses bearer tokens with `401` refresh.
4. Remove unused showcase folders under `components/features/` and their corresponding routes/nav entries.
5. Run `npm run verify` and `npm run build`.
