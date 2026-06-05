# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Warning**: This is Next.js 16 with React 19 — APIs and conventions differ from older versions. Read `node_modules/next/dist/docs/` before writing new Next.js patterns. Heed deprecation notices.

## Commands

```bash
bun dev       # http://localhost:3001
bun build
bun lint
bunx tsc --noEmit
```

No test runner is configured.

## Environment

Copy `.env.example` to `.env.local`. Required vars:

- `NEXT_PUBLIC_SUPABASE_URL` — from Supabase project Settings → API
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — from Supabase project Settings → API

For local development, use `supabase start` (Supabase CLI) — it spins up the full stack including Postgres, Auth, and Studio. Apply migrations with `supabase db reset`.

## Architecture

### Route structure

All user-facing routes live under `src/app/[locale]/` (next-intl locale routing). Supported locales: `en` (default) and `fa` (Farsi/RTL). Dashboard routes (`/[locale]/dashboard/**`) are auth-protected.

```text
src/app/
  [locale]/
    page.tsx              # Landing page
    layout.tsx            # Locale layout: providers, fonts, RTL
    auth/login/           # Login page
    auth/register/        # Register page
    dashboard/
      layout.tsx          # Dashboard shell
      page.tsx            # Dashboard home
      tracker/page.tsx    # Expense tracker
  api/auth/callback/      # Supabase OAuth code exchange
```

### Middleware (`src/proxy.ts`)

Runs on every request in this order:

1. Refresh the Supabase session (rotates token, writes cookies)
2. Redirect unauthenticated users away from `/[locale]/dashboard/**` to `/[locale]/auth/login`
3. Run next-intl middleware for locale routing
4. Merge Supabase cookies onto the intl response

**Important**: The middleware exports as `proxy` (not `middleware`) because Next.js 16 changed the export convention — see the file for the `config.matcher`.

### Supabase client patterns

Three separate clients depending on context:

| File | Use in |
| --- | --- |
| `src/lib/supabase/client.ts` | Client Components, feature `api.ts` files |
| `src/lib/supabase/server.ts` | Server Components, Route Handlers |
| `src/lib/supabase/middleware.ts` | `src/proxy.ts` only — session refresh |

Never use the browser client in Server Components or the server client in Client Components.

### Auth flow

- **Sign in**: email/password via `supabase.auth.signInWithPassword()`
- **Register**: OTP confirmation — `signUp()` sends OTP email → user enters code → `verifyOtp()` → `updateUser({ password })`. Requires "OTP instead of magic link" enabled in Supabase Dashboard.
- **OAuth callback**: `src/app/api/auth/callback/route.ts` handles the PKCE code exchange and redirects to `/en/dashboard`.
- **Client-side auth state**: `SupabaseProvider` (`src/providers/SupabaseProvider.tsx`) exposes `useSupabase()`, `useUser()`. Queries that require auth gate on `enabled: !!user`.

### Feature structure

Each feature in `src/features/` follows the same shape:

- `api.ts` — raw Supabase calls, no React
- `hooks.ts` — TanStack Query wrappers (`useQuery`/`useMutation`) that import from `api.ts`
- `types.ts` — TypeScript types
- `components/` — React components for that feature

Currently implemented features: `auth`, `tracker` (expense tracking), `dashboard` (shell + charts), `landing` (marketing page).

### Data layer

**Tables** (both with RLS):

- `expense_categories` — `is_system = true` rows are shared system categories (`user_id = null`); users can add custom categories with their own `user_id`.
- `expenses` — per-user, filtered by `user_id = auth.uid()` via RLS.

All Supabase queries use the snake_case column names; `api.ts` files map them to camelCase types via explicit `map*` functions.

### i18n

Translations live in `messages/en.json` and `messages/fa.json`. Access via `next-intl`'s `useTranslations()` in client components or `getTranslations()` in server components. Farsi layout uses `dir="rtl"` set in `src/app/[locale]/layout.tsx`.
