# DebtMate — Supabase Edition

Next.js 16 app demonstrating Supabase Auth + Postgres + Row Level Security.
Features: email/phone OTP registration, password login, expense tracker with categories and charts.

## Stack

- **Next.js 16** — App Router, Server Components
- **Supabase Auth** — email/phone OTP, password-based login, JWT sessions via cookies
- **Supabase Postgres** — direct client queries, Row Level Security (no separate backend)
- **`@supabase/ssr`** — session management with Next.js middleware
- **TanStack Query v5** — client-side caching
- **next-intl** — English + Farsi (RTL)

---

## Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- [Docker Desktop](https://docs.docker.com/desktop/) — must be **running** before any local Supabase commands
- Supabase CLI

```bash
brew install supabase/tap/supabase
```

---

## Local Development (recommended)

Runs the **full Supabase stack** locally — no cloud account needed.
Includes PostgreSQL, Auth (GoTrue), PostgREST, and Studio UI.

### Step 1 — Start Docker Desktop

Open **Docker Desktop** from your Applications folder and wait until the whale icon in the menu bar stops animating. Docker must be running before the next step.

### Step 2 — Start local Supabase

```bash
supabase start
```

First run pulls Docker images (~2–5 min). When ready you'll see:

```text
API URL:   http://127.0.0.1:54321
DB URL:    postgresql://postgres:postgres@127.0.0.1:54322/postgres
Studio:    http://127.0.0.1:54323
anon key:  eyJhbGc...
```

### Step 3 — Apply the migration

```bash
supabase db reset
```

Runs `supabase/migrations/001_initial.sql` — creates tables, RLS policies, and seeds 10 system categories.

### Step 4 — Set environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with the values printed in Step 2:

```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key from supabase start>
```

### Step 5 — Install dependencies and run

```bash
bun install
bun dev
```

App: **<http://localhost:3001>** — Studio (DB browser): **<http://127.0.0.1:54323>**

### Stopping / resetting

```bash
supabase stop            # stop all containers, keep data
supabase stop --no-backup # stop and delete all local data
supabase db reset        # wipe and re-apply migrations (clears all rows)
```

---

## Supabase Cloud (alternative)

Use this if you want to deploy to production or skip running Docker locally.

### 1. Create a project

Go to [supabase.com](https://supabase.com), create a free project, and note your Project URL and Anon key (Settings → API).

### 2. Run the migration

Open the **SQL Editor** in the Supabase dashboard and paste `supabase/migrations/001_initial.sql`.

### 3. Enable OTP auth

Dashboard → **Authentication → Providers → Email** → enable **"Use OTP for email confirmation"**.

### 4. Set environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 5. Run

```bash
bun install && bun dev
```

---

## Development Commands

```bash
bun dev             # start dev server on port 3001
bun build           # production build
bun start           # start production server
bunx tsc --noEmit   # type-check without building
bun lint            # run ESLint
```

---

## Project Structure

```text
src/
  app/
    [locale]/
      auth/login/       # login page
      auth/register/    # OTP registration (2 steps)
      dashboard/        # protected — auth check in layout.tsx
        tracker/        # expense tracker
    api/auth/callback/  # Supabase auth redirect handler
  features/
    auth/               # login & register forms, Supabase auth API calls
    tracker/            # expense CRUD, categories, stats charts
    dashboard/          # shell, sidebar, topbar
    landing/            # marketing landing page
  lib/
    supabase/
      client.ts         # createBrowserClient() — used in client components
      server.ts         # createServerClient() — used in Server Components
      middleware.ts     # session refresh helper for proxy.ts
  providers/
    SupabaseProvider.tsx  # user session context (useUser(), useSupabase())
  proxy.ts              # Next.js middleware: session refresh + intl routing
supabase/
  migrations/
    001_initial.sql     # tables, RLS policies, seeded system categories
```

---

## Auth Flow

**Registration (2 steps):**

1. Enter email → `supabase.auth.signUp()` → Supabase sends OTP email
2. Enter OTP code + password → `supabase.auth.verifyOtp()` + `updateUser({ password })`

**Login:**

- `supabase.auth.signInWithPassword({ email, password })`

**Session:**

- Stored in cookies, refreshed automatically by `proxy.ts` middleware on every request
- Server Components use `createServerClient()` + `supabase.auth.getUser()` for auth checks
- Client Components use `useUser()` from `SupabaseProvider`

---

## Database Schema

```sql
expense_categories (id, user_id, name, icon, color, is_system, created_at)
expenses          (id, user_id, title, amount, currency, category_id, note, date, ...)
```

**RLS rules:**

- Categories: everyone sees system categories; users see only their own custom ones
- Expenses: users see and manage only their own rows
