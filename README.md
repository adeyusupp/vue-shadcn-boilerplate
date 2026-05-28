# Vue Shadcn Boilerplate

Vue 3.5 + TypeScript starter wired with shadcn-vue, Tailwind v4, Pinia, Vue Router, TanStack Vue Query, Axios, ApexCharts, vee-validate + zod.

## Stack

- Vue 3.5 + TypeScript (strict)
- Vite 7 + `@tailwindcss/vite` (Tailwind v4)
- shadcn-vue (Reka UI primitives) — `src/components/ui-kit/`
- Pinia, Vue Router 4 (web history)
- TanStack Vue Query + DevTools
- Axios (separate instance per third-party API)
- ApexCharts via `vue3-apexcharts`
- vee-validate + zod (forms)
- `@internationalized/date` (date picker / range)
- Vue DevTools (Vite plugin)
- ESLint flat config + Prettier
- pnpm

## Quickstart

```bash
pnpm install
cp .env.example .env
pnpm dev          # http://localhost:5173
```

Default credentials: any email + any 8-char password (mock auth enabled via `VITE_USE_MOCK=true`).

## Scripts

| Script | What |
|--------|------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Type-check + production build |
| `pnpm preview` | Serve the production build |
| `pnpm type-check` | `vue-tsc --noEmit` |
| `pnpm lint` | ESLint --fix |
| `pnpm format` | Prettier write |

## Environment

| Var | Description |
|-----|-------------|
| `VITE_API_BASE_URL` | Base URL for the primary backend |
| `VITE_USE_MOCK` | `true` → use seeds in `src/data/*` (auth + users) |
| `VITE_STARWARS_API_BASE_URL` | Star Wars Databank base URL (live API demo) |

## Project structure

```
src/
├── api/              # axios.ts + per-resource fns + queryClient.ts + starwars.ts (separate axios)
├── assets/           # global CSS (Tailwind v4 + theme tokens + sidebar tokens)
├── components/
│   ├── ui-kit/       # shadcn-vue primitives — raw, replaceable, do not edit by hand
│   ├── ui/           # project wrappers / compositions (App* + DataTable, StatusBadge, Toast)
│   ├── layout/       # AppTopbar, AppFooter
│   ├── filters/      # FilterCard
│   ├── auth/         # AuthShell, AuthPanel, SocialButtons, DividerOr
│   ├── dashboards/   # StatCard, RevenueChart
│   ├── AppSidebar.vue / NavMain.vue / NavUser.vue   # sidebar-07 block (wired to menu.ts)
│   └── ...
├── constant/         # menu.ts (sidebar config with nested submenu groups)
├── data/             # mockUsers.ts
├── hooks/            # useAuth, useToast, useModal, useTheme, useBodyClass
├── layouts/          # DefaultLayout (SidebarProvider + SidebarInset), AuthLayout
├── lib/              # cn (utils) + valueUpdater
├── pages/
│   ├── Dashboard.vue
│   ├── Users/List.vue
│   ├── Starwars/Characters.vue       # live public API demo
│   ├── Examples/                     # showcase pages for reusable patterns
│   │   ├── Button.vue                # AppButton (loading, icons, variants)
│   │   ├── Input.vue                 # AppInput (label, hint, error, prefix/suffix)
│   │   ├── Select.vue                # AppSelect (flat + grouped options array)
│   │   ├── Card.vue                  # AppCard (title, description, action, footer slots)
│   │   ├── Toast.vue                 # useToast() — success/error/info/warning + actions
│   │   ├── Dialog.vue                # AppDialog (info, form, destructive)
│   │   ├── ConfirmDialog.vue         # AppConfirmDialog (preset over AppDialog)
│   │   ├── Form.vue                  # vee-validate + zod via AppFormField
│   │   ├── DatePicker.vue            # AppDatePicker + AppDateRangePicker
│   │   └── Combobox.vue              # AppCombobox single + multi searchable
│   ├── Auth/SignIn.vue / SignUp.vue / ForgotPassword.vue
│   └── NotFound.vue
├── router/           # index.ts + guards.ts (layout-based auth gate)
├── stores/           # auth (token + user, persisted), app
├── types/            # api, user, starwars, env, router (d.ts)
├── utils/            # formatter, hrefInterceptor
├── App.vue
└── main.ts
```

## `ui-kit/` vs `ui/`

- **`src/components/ui-kit/`** — raw shadcn-vue primitives produced by the CLI. Treat as vendor code. Re-pull via `pnpm dlx shadcn-vue@latest add <name> --overwrite` whenever the registry changes.
- **`src/components/ui/`** — project-level compositions and wrappers. Custom code lives here:

  | Component | Purpose |
  |---|---|
  | `AppButton.vue` | Button + `loading`, `loadingText`, `iconLeft/Right`, `iconOnly`, `fullWidth`, all shadcn variants |
  | `AppInput.vue` | Input + `label`, `hint`, `error`, `iconLeft/Right`, `prefix`/`suffix`, `required` |
  | `AppSelect.vue` | Select w/ `options: SelectOption[] \| SelectGroupOption[]` (flat or grouped) |
  | `AppCombobox.vue` | Popover + Command searchable select, `multiple` toggle, badges for multi |
  | `AppDatePicker.vue` | Popover + Calendar; locale + dateStyle + min/max |
  | `AppDateRangePicker.vue` | Popover + RangeCalendar |
  | `AppDialog.vue` | Dialog w/ `title`, `description`, `variant` (default/destructive), `size`, `loading`, `closeOnConfirm`, footer slot |
  | `AppConfirmDialog.vue` | Preset over AppDialog for destructive confirms |
  | `AppCard.vue` | Card + `title`, `description`, `action`/`footer`/`header` slots, `padded` toggle |
  | `AppFormField.vue` | FormField + FormItem + FormLabel + FormControl + FormMessage in one slot-driven wrapper |
  | `DataTable.vue` | Generic, sortable, paginated, slotted table |
  | `DataTablePagination.vue` | Page-size selector + numbered pagination |
  | `StatusBadge.vue` | Colored pill (success/warning/danger/info/neutral) |
  | `Toast.vue` | Mount-point wrapper over `<Toaster>` (theme + defaults) |

`components.json` points `"ui": "@/components/ui-kit"`, so future `shadcn-vue add` writes into `ui-kit/`.

## Adding shadcn-vue components

```bash
pnpm dlx shadcn-vue@latest add accordion
pnpm dlx shadcn-vue@latest add sidebar-07 -y     # block install (already done)
```

CLI uses `components.json` + `@/*` alias from `tsconfig.json`.

## Primary color scale

`#004D43` is the brand base (mapped to `--color-primary-600`). Full scale 50–950 lives in `src/assets/index.css` under `@theme inline` using OKLCH. shadcn semantic tokens (`--primary`, `--ring`, `--sidebar`, `--sidebar-accent`, ...) reference the same scale, so every component picks up the brand automatically. Dark mode swaps each layer to lighter primary tones.

## Sidebar (sidebar-07 block)

Officially installed shadcn-vue block. Wired in:

- `src/components/AppSidebar.vue` — root, reads `sidebarMenu` from `constant/menu.ts`
- `src/components/NavMain.vue` — nested groups via `Collapsible`, active state per route (`RouterLink`)
- `layouts/DefaultLayout.vue` — wraps app in `<SidebarProvider><AppSidebar /><SidebarInset>…</SidebarInset></SidebarProvider>`
- `AppTopbar.vue` uses `<SidebarTrigger />` to collapse/expand
- Custom CSS tokens (`--sidebar`, `--sidebar-accent`, …) defined in `src/assets/index.css`

To change menu items: edit `src/constant/menu.ts`. Children create a collapsible submenu automatically.

## Reusable `DataTable`

`src/components/ui/DataTable.vue` — generic over row type:

- Header (custom green) with sortable columns
- Toolbar (`Total N Data`, optional `Unduh` button) rendered outside the card
- Server-driven pagination + page-size selector
- `cell-<key>` slots for custom rendering
- `actions` slot for trailing icon buttons
- Skeleton + empty state

See `src/pages/Users/List.vue` (mock data + filters) and `src/pages/Starwars/Characters.vue` (live API) for two reference integrations.

## Auth flow

- `stores/auth.ts` — token + user, persisted to `localStorage` via `useStorage`
- `hooks/useAuth.ts` — TanStack mutations w/ toasts (`signIn`, `signUp`, `forgotPassword`, `signOut`)
- `router/guards.ts` — redirects unauthenticated `default` routes → `/auth/sign-in?redirect=…`
- `api/axios.ts` — request interceptor attaches `Authorization: Bearer <token>`; 401 → clear + redirect

Auth pages use vee-validate + zod (`SignIn`, `SignUp`, `ForgotPassword`).

## Example pages (`/examples/*`)

| Path | Demonstrates |
|------|--------------|
| `/examples/button` | `AppButton` — variants, sizes, icons, loading, full-width |
| `/examples/input` | `AppInput` — labels, hints, errors, prefix/suffix, icons |
| `/examples/select` | `AppSelect` — flat + grouped options array |
| `/examples/card` | `AppCard` — header/action/footer/custom-header slots |
| `/examples/toast` | `useToast()` — 4 kinds + action toast |
| `/examples/dialog` | `AppDialog` — info, edit-form, destructive-confirm patterns |
| `/examples/confirm-dialog` | `AppConfirmDialog` — preset destructive/info confirm w/ loading |
| `/examples/form` | Full vee-validate + zod form via `AppFormField` + `AppSelect` |
| `/examples/date-picker` | `AppDatePicker` + `AppDateRangePicker` (`@internationalized/date`) |
| `/examples/combobox` | `AppCombobox` single + multi searchable select |

All grouped under "Examples" submenu in the sidebar.

## DevTools

- **Vue DevTools** (in-app overlay) — `Alt+Shift+D` toggle, standalone window at `/__devtools__/`
- **Vue Query DevTools** — flower icon bottom-left, dev-only via `import.meta.env.DEV`
- Pinia + Router + Components panels available out of the box (browser ext or in-app)

## Mock vs real backend

Toggle `VITE_USE_MOCK` in `.env`:

- `true` — `api/auth.ts` + `api/users.ts` return seeds from `data/` after a short delay
- `false` — `axios.ts` instance hits `VITE_API_BASE_URL`

Star Wars page always uses its own axios instance (`api/starwars.ts`) hitting `VITE_STARWARS_API_BASE_URL` — separate from main auth-bearing instance, demonstrating the pattern for adding additional third-party API clients.
