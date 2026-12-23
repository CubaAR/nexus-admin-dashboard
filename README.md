# Nexus Admin Dashboard

A SaaS Admin Dashboard built in pure **JavaScript (`.js`/`.jsx`)** with **React 19**, **Vite 6**, **Tailwind CSS v4**, **React Router v7**, **Recharts**, **Lucide React**, and **Supabase** (Auth + PostgreSQL with Row Level Security).

## Live Demo & Test Credentials

Use the pre-configured recruiter demo account on `/sign-in`:

- **Email:** `demo@nexus-admin.app`
- **Password:** `DemoUser@2026!`

The Login tab includes a **Recruiter Demo Access** panel with a one-click **Fill Demo Credentials** button so reviewers can sign in immediately without registering a new account.

> New user registrations start with clean, empty user-scoped tables in Supabase (no hardcoded fixture seeding). You can create customers, products, and orders directly in the UI and watch all KPIs, charts, inventory counts, and reports update live.

## Features

- **Supabase Auth & Security**
  - Sign in, sign up, forgot password, and password reset flows (`src/features/auth/`).
  - Recovery-link route lock (`isRecovery` redirects to `/reset-password` until password reset completes).
  - Cross-tab session synchronization via `window` `storage` events and serialized token refreshes.
- **PostgreSQL + Row Level Security (RLS)**
  - User-scoped tables (`products`, `customers`, `orders`, `order_items`, `user_settings`) defined in `supabase/schema.sql` with `auth.uid() = user_id` RLS policies.
  - Live data layer in `src/shared/api/` (`workspaceStore.js`, `productsApi.js`, `customersApi.js`, `ordersApi.js`, `settingsApi.js`) with throttled `visibilitychange` tab revalidation.
- **Inventory & Order Integrity**
  - Order creation validates requested quantities against live `product.stock`, deducts inventory on creation (with rollback on failure), restores stock when an order moves to `Cancelled`, and re-deducts if moved out of `Cancelled`.
  - Allowed status transitions (`Pending -> Processing -> Shipped -> Delivered`, or `Cancelled` from `Pending`/`Processing`) with normalized status history timelines.
- **Live Analytics, Reporting & Exports**
  - Overview, Analytics, and Reports compute KPIs, category breakdowns, AOV trends, activity feeds, and daily report rows dynamically from live Supabase records.
  - CSV exports (`src/shared/utils/csv.js`) neutralize spreadsheet formula prefixes (`=`, `+`, `-`, `@`, `\t`, `\r`).
- **URL State, Accessibility & Code Splitting**
  - Search queries, date ranges, filters, sort columns, and pagination persist in URL search parameters (`useSearchParams`).
  - Route-level lazy loading (`React.lazy`), Vite vendor chunking (`vendor-charts`, `vendor-icons`), global `ErrorBoundary`, native `<dialog>` modals, and Escape-key focus restoration on header popovers.

## Tech Stack

- **UI & Routing:** React 19, React Router v7, Lucide React
- **Charts & Styling:** Recharts 2.15, Tailwind CSS v4, custom CSS design tokens (light & dark themes)
- **Backend & Persistence:** Supabase Auth & PostgreSQL (RLS)
- **Testing & Tooling:** Vitest, Vite 6, ESLint 9, Prettier 3

## Project Structure

```text
nexus-admin-dashboard/
  supabase/
    schema.sql
  src/
    app/                  # Router (React.lazy routes, 404 page), ErrorBoundary
    components/layout/    # AppShell, Sidebar, Header, GlobalSearch, Notifications, ProfileMenu
    features/
      auth/               # AuthProvider, authClient, RouteGuards, AuthPage
      overview/           # Live KPIs, revenue & category charts, recent orders & activity
      analytics/          # Period comparison, order trends, AOV trend, payment mix
      reports/            # Daily/summary/category reports, CSV export, print layout
      orders/             # Order creation, stock validation, status history, CSV export
      customers/          # Customer directory, order-joined LTV, status updates
      products/           # Product catalog CRUD, SKU validation, stock alerts
      settings/           # Profile, theme, currency, locale & notification preferences
    shared/
      api/                # Supabase REST helpers, workspace store, domain APIs
      components/         # StatCard, Toast, EmptyState, chart components
      hooks/              # Shared date-range URL hook
      utils/              # Currency/date formatters, CSV escaping & download helpers
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Create `.env` in the project root with your Supabase project credentials:

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

3. **Provision database schema:**

   Run `supabase/schema.sql` in your Supabase SQL Editor to create the tables and RLS policies.

4. **Run locally:**

   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm test` — Run Vitest unit tests (`src/shared/utils/formatters.test.js`, `src/shared/utils/csv.test.js`, `src/features/orders/utils/orderManagement.test.js`)
- `npm run lint` — Run ESLint across the project
- `npm run format` — Format source files with Prettier
- `npm run format:check` — Verify Prettier formatting
- `npm run build` — Create the production bundle in `dist/`
