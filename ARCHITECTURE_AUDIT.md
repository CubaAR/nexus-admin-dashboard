# Nexus Admin Dashboard architecture audit

Audit date: 2026-10-12. Scope: the full `src` tree, project scripts and dependency list, TypeScript and ESLint configuration, Prettier configuration, and the project instructions. This is a source/configuration audit; no browser interaction or automated behavior tests are available in the repository.

> This document contains dated audit history. For current findings, see **Current source audit (2026-12-06)** at the end. Earlier notes about Redux being installed are historical and were superseded by the dependency cleanup recorded below.

## Findings

- **Feature ownership leaks:** currency/date/integer formatting and CSV escaping are implemented in `features/overview/utils/analytics.ts`, then imported by Orders, Customers, Reports, and other features. Orders therefore depends on Overview for generic CSV behavior and display formats.
- **Repeated UI:** order status badges are separately implemented in the Orders table and order details dialog. Management tables and pages have similar sort/pagination/empty-state markup, but the datasets and interactions differ; shared primitives already cover metric summaries, sort buttons, and toast feedback.
- **Large responsibility clusters:** `styles.css` is about 69 KB despite 153 formatted lines. Overview analytics combines period aggregation, chart series, order-derived summaries, CSV escaping, and two exports. `OrderDetailsDialog`, `SettingsPage`, `ReportsPage`, and management table components are among the largest UI modules, though each has feature-specific behavior that should remain local.
- **State/business logic:** substantial state has already been separated into feature hooks. Products, Orders, Customers, Settings, and Notifications have different storage shapes and validation rules; their parsing/error fallbacks must not be collapsed into one generic persistence layer. Customer totals derive from persisted orders and are recomputed in more than one customer view.
- **Cross-feature data coupling:** Customer fixtures and global search read Orders/Products data intentionally to maintain order relationships and search current records. These integration points need an explicit shared data boundary before moving, not blind deduplication.
- **State management:** Redux Toolkit/React Redux are installed and mounted, but the only reducer is empty and no application code uses Redux state. Preferences Context and feature-local state currently own the actual state.
- **CSS and error behavior:** design tokens and responsive/dark-theme rules exist, but the single stylesheet is dense and needs selector-usage review before deletions. Storage operations intentionally differ: some read paths fall back safely while writes can surface failures; changing these behaviors could affect users' data.
- **Verification gaps:** there is no test script or test framework, and browser/viewport checks have not been performed. Typecheck, lint, and production build are available. Preserve URL query synchronization, modal keyboard behavior, order history validation, SKU uniqueness, INR/India conventions, profile display, and CSV values.

## Prioritized refactoring plan

1. Move locale-aware currency/date/integer formatting and CSV escaping into shared pure utilities. Update imports without changing formats or serialized values.
2. Refactor Products in place: retain its existing hooks and validation utilities; extract only verified duplicated markup/derivation and keep SKU, low-stock, valuation, URL query, and storage rules intact.
3. Refactor Orders and Customers: use one order status badge where semantics match; preserve payment badges, legal transitions/history, pagination behavior, and customer joins.
4. Review Overview, Analytics, and Reports for shared calculations and export code while retaining each page's distinct presentation and period boundaries.
5. Simplify Settings and the shell. Remove the empty Redux provider/store only if the complete usage scan still shows no Redux consumers; retain Preferences Context and profile behavior.
6. Consolidate CSS only where selector use and cascade behavior are clear; preserve responsive, light/dark, reduced-motion, and print rules.
7. Run final format check, lint, typecheck, build, dependency/import review, and document browser-only checks that remain.

## Intentionally separate behavior

- Orders, Customers, and Products keep separate domain filters/sorts because their searchable fields, filters, sorting defaults, and reset behavior differ.
- Each feature keeps its own persisted-data schema and malformed-data fallback. Shared storage helpers would obscure domain validation and failure semantics.
- Reports keeps its daily rows/print workflow; Analytics keeps period comparisons and dashboard charts; Overview keeps the operational snapshot.
- Product and order dialogs remain feature-specific. Only their matching shared primitives should be consolidated.

## Refactoring completed (2026-10-12)

- Shared INR/date/integer formatters, percentage change, CSV escaping/row serialization, and the eight-row management page size now have shared implementations.
- Products derive inventory summaries and categories in one feature utility; its table consumes the shared formatter directly.
- Customer order indexing now stores each customer's order list and total together. Filtering/sorting, table spend, detail spend, and customer insights read that aggregate.
- Overview and Orders reuse one order/payment status badge. Analytics CSV generation now belongs to Analytics.
- Removed the unused empty Redux store/provider and the unused Redux packages. Preferences Context remains the settings state source.
- Formatted the CSS with Prettier and merged only confirmed duplicate status-badge, pagination, empty-state, and root-token rules. Responsive/theme-specific overrides remain.
- Default/reset profile is Cuba Arivukkadal and the initials fallback is CA, as required by project behavior.
- Final format check, lint, typecheck, and production build passed. A TypeScript import-graph scan found no cycles. There is no automated test framework/script and no browser automation, so interactive/storage/theme behavior remains to be checked manually.

## Automated testing and end-to-end verification (2026-10-12)

The current testable domain logic remains in pure feature/shared utilities: order transitions and persisted-history validation in `orderManagement.ts`; product parsing, validation, SKU uniqueness, and list derivation in `productManagement.ts`; customer-order joins and spend totals in `customerManagement.ts`; INR/date formatting and CSV escaping in shared utilities; and date-window logic in Orders, Analytics, and Reports. The order timeline presentation is currently derived in `OrderDetailsDialog.tsx`.

No test script/framework or browser automation is configured. Node v22.13.1 and Prettier are installed, but Vitest, Testing Library, Playwright, and browser executables are unavailable. npm is configured offline and the cache did not contain Vitest. A bounded registry install/query was attempted with normal TLS checks enabled; npm returned `UNABLE_TO_VERIFY_LEAF_SIGNATURE` requesting `https://registry.npmjs.org/vitest`. No TLS verification bypass was used and no dependencies or lockfile changes were made.

Verification performed on 2026-10-12: `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm run build` all passed. The production build transformed 2,293 modules without a chunk-size warning. `npm test` was attempted and failed because `package.json` has no test script. No unit or browser tests were run, so no behavior has been confirmed by automated interaction coverage and no behavior defects were established in this phase. No application source was changed.

Outstanding: correct the registry certificate chain or provide independently verified package artifacts; install a Vite-compatible unit test runner and a browser runner; test lifecycle transitions, timeline/history, invalid product inputs and duplicate SKUs, customer aggregation, India formatters, date boundaries, CSV contents, CRUD and reload persistence, cross-feature totals, table controls, Analytics/Reports reconciliation, preferences, dialogs, and navigation. Until then, execute these workflows manually in a real browser. Preserve existing feature-specific date windows when adding boundary assertions because Orders uses timestamps while analytics/report rows use daily records.

## Registry TLS diagnosis and testing status (2026-10-12)

The prior `UNABLE_TO_VERIFY_LEAF_SIGNATURE` could not be conclusively attributed to a TLS inspection product because a verified registry certificate chain was unavailable. Inspection found: npm registry is `https://registry.npmjs.org/`; `strict-ssl=true`; `offline=true` is injected by `NPM_CONFIG_OFFLINE`; no user/global/project `.npmrc`, CA file, or CA bundle environment variable exists. The configured proxy environment points at an unavailable loopback endpoint, which had no listener during the connectivity check.

Both Windows trusted root stores contain an antivirus-labeled CA candidate (valid 2010-2040, CA constraint true); Node v22.13's built-in roots do not contain it. This is consistent with HTTPS inspection, but does not prove that this CA signed the failed registry connection. No npm trust setting was changed. The network administrator should restore the approved reachable proxy, inspect the actual presented certificate chain, and confirm the intended CA fingerprint through a trusted out-of-band channel. If confirmed, provide the public CA PEM and configure Node/npm through `NODE_EXTRA_CA_CERTS` so the verified CA is added while Node's built-in public roots remain available. Keep `strict-ssl=true`; verify `npm view vitest version --offline=false` and TLS configuration before attempting package installation. If the chain does not match the candidate, follow the administrator's approved proxy/CA remediation instead.

**Checks passed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build` (2,293 modules, no chunk-size warning).

**Blocked/not configured:** `npm test` fails because there is no test script; Vitest and browser automation are not installed and cannot be fetched through the current offline/unreachable-proxy environment. No unit or browser tests were performed. No app source, dependency manifest, or lockfile changed; no defect was confirmed or fixed. Browser workflows outstanding include lifecycle/history, product/customer CRUD and persistence, search/filter/sort/pagination, analytics/report reconciliation, CSV export, preferences, dialogs, and navigation.

## Application regression review (2026-10-12)

A local Vite instance was exercised in the installed Microsoft Edge browser using its built-in DevTools protocol and the existing Node runtime. No browser tooling or application dependencies were installed. No npm/proxy/CA settings were changed. The temporary browser harness was not added as a repository test suite.

### Verified in browser

- All seven routes rendered; direct `/products` navigation and its SPA refresh response worked. No JavaScript console errors were observed. One request aborted during a route change, as expected when navigation supersedes the previous document request.
- Product create/edit/delete and reload persistence worked. Blank required fields prevented creation, duplicate SKU was rejected, and Escape dismissed product/delete dialogs without unintended mutation. Category filtering, descending price sorting, and pagination produced expected rows.
- Order lifecycle progressed Pending -> Processing -> Shipped -> Delivered. All four history events appeared in the timeline, persisted after reload, and Delivered could not transition further. Search, status filter, sorting, and pagination were exercised.
- Customer list/detail agreed for Meera Krishnan: one order and INR 4,897 spend; search found the customer.
- Analytics and Reports both showed INR 53,569 for the 30-day gross order value. Reports daily rows rendered. Downloaded Orders and Reports CSV files were inspected for headers and representative IDs/status/summary/INR values.
- Profile save showed success feedback. Dark theme survived reload and Light restored. Global search returned Meera Krishnan and selection navigated to Customers.
- Product dialog centering and Escape behavior, delete dialog Escape cancellation, and mobile drawer open/Escape close were checked. Desktop 1440px, tablet 768px, and mobile 390px layouts were inspected; the final tablet/mobile documents had no horizontal page overflow.
- No browser JavaScript console errors were observed. The initially missing `/favicon.ico` request was removed by linking a new local brand-matching `/favicon.svg`; final browser request returned HTTP 200.

### Reproduced defects fixed

1. `mockOrders.ts` constructed fixture timestamps using the current time on every page load. On reload, a newly generated Pending fixture timestamp could be later than a valid persisted status-history event, causing stored order state/history to be rejected and reset. Fixture dates now use the start of the current local day; the full status timeline remained intact through a reload in the final browser run.
2. At a 768px viewport, the top bar overflowed horizontally and clipped profile text. The compact top bar now reduces gaps/padding and hides the profile copy and chevron at the existing tablet breakpoint. Final measured page width was 753px within a 768px viewport; mobile remained 390px within 390px.
3. The page linked to no favicon and requested a missing icon, generating a browser 404. Added `public/favicon.svg` and linked it from `index.html`; final request succeeded.

### Verification commands

- `npm run format:check` - passed.
- `npm run lint` - passed.
- `npm run typecheck` - passed.
- `npm run build` - passed; 2,293 modules transformed, no chunk-size warning, and `dist/favicon.svg` emitted.

### Outstanding risks and checks


## Final portfolio readiness review (2026-10-13)


## Current source audit (2026-12-06)

### Scope and method

Re-enumerated the current `src` tree (94 files, including the authentication feature added in Phase 1), reviewed current package scripts/dependencies, strict TypeScript and lint configuration, auth client/provider/routes/forms, app shell/profile sign-out, feature hooks and persistence boundaries, and the existing dated architecture findings. Ran the available static checks and searches for loose typing, suppressed diagnostics, TODO markers, unsafe HTML/eval, secret-like names, and storage access. This phase is source-level; no browser session or live Supabase project was available.

### Current findings

- **Types and static quality:** TypeScript remains strict with unused locals/parameters rejected. ESLint and typecheck pass. The source scan found no explicit `any`, `@ts-ignore`, `@ts-expect-error`, or ESLint suppressions. Two `console.error` calls are limited to CSV export failures and have corresponding user-facing error handling.
- **Dependencies:** `npm ls --depth=0` resolves the declared installed tree. React, React DOM, React Router, Lucide, and Recharts are used by the app; Vite, Tailwind, TypeScript, ESLint, and Prettier are used by scripts/build/configuration. No unused dependency was confirmed. Supabase's official SDK is not installed because the configured npm cache is offline and the registry attempt did not complete; Auth currently calls the provider's REST endpoints directly.
- **Routing and auth:** Seven dashboard pages remain lazy-loaded under an auth guard; the four credential/recovery routes are outside the shell; sign-in and sign-up redirect authenticated users. Provider tokens, not passwords, are persisted, refreshed, and cleared on sign-out. This is a frontend navigation boundary only: no backend data/API is protected by it. After Phase 2 review, a successful sign-in now restores the originally requested in-app path from router state.
- **Auth storage robustness:** Review found that blocked `localStorage` could throw from auth persistence and malformed-session cleanup. `authClient.ts` now guards storage access and validates the stored token/expiry/user shape. If browser storage is disabled, in-memory auth can still work for the current page session, but refresh persistence cannot be guaranteed.
- **Data persistence:** Products, order status/history, preferences, and notification read state use feature-specific schemas and malformed-data handling. Product/order/preferences write failures are caught at their feature boundary and reported as session-only changes; notification read-state falls back to memory. Keep these schemas separate. Their keys are browser-wide rather than Supabase-user-scoped because the business data is a shared fictional demo; signing in as a different account in the same browser can see those same local demo edits.
- **Architecture and rendering:** Feature hooks own URL filters, sorting, pagination, CRUD, and domain-derived metrics. Shared formatting, CSV serialization/download, metric/sort/status primitives, and notifications are already centralized. Memoization is used for material derived lists/charts; small four-item notice construction and similarly small summaries do not justify additional memoization. The multi-mode `AuthPage` is the newest broad component; consider extracting mode-specific form sections if auth behavior grows, but no rewrite is needed for the current four simple flows.
- **Validation and accessibility:** Forms use strict controlled inputs and local validation; auth fields are label-associated, errors and loading have live/alert roles, and show/hide password is a named button. Native management dialogs and global focus/reduced-motion styles remain established behavior from prior review. Static review cannot establish contrast, responsive appearance, focus return, or provider email flows.
- **Security scan:** No service-role key, private key pattern, unsafe HTML injection, `eval`, or `new Function` usage was found in source/docs. Only the public Supabase URL/anon key are configured as `VITE_` values. Client-side token storage is exposed to same-origin script execution; keep dependencies trusted and never treat this static dashboard as server-side authorization. No authentication behavior has been tested against a real Supabase project.
- **Automated coverage:** No test script or test framework is configured. Pure utilities are suitable for later focused tests, especially order transition/history validation, product validation/CRUD derivation, customer order aggregation, CSV serialization, report ranges, and auth response/session parsing. No tests were added in this audit phase.
- **Maintainability risks, not defects:** `styles.css` is a large single stylesheet; several feature pages/dialogs remain comparatively large. This is a future decomposition/design-system concern, not evidence of broken behavior. Keep data rules and print/theme/responsive cascade intact during any later split.

### Phase 2 changes

- Hardened Supabase session storage reads/writes against unavailable browser storage and reject malformed persisted expiry/token/user records.
- Preserved the intended protected destination after a successful sign-in.
- No other confirmed source defect justified a broader rewrite.

### Verification

- `npm run format:check` - passed.
- `npm run lint` - passed with no warnings.
- `npm run typecheck` - passed.
- `npm run build` - passed; 2,298 modules transformed with no chunk-size warning.
- `npm ls --depth=0` - passed; declared installed dependencies resolve.
- Browser behavior, Supabase email delivery/session revocation, and account-specific backend authorization remain unverified or out of scope for this source audit.

### Next phase

Phase 3 - UI/UX Production Audit. No Phase 3 work is included here.
- Read `AGENTS.md`, this audit, `README.md`, and `package.json` before changes. Rewrote the README to document the actual stack, feature-oriented architecture, setup and scripts, Vercel/Netlify configuration, and honest client-only limitations. Removed stale Redux claims. No screenshots were available to include; no demo URL was invented.
- Browser checks requested for this review could not be performed. No browser automation tool was exposed. Although Chrome and Edge executables are installed, the local DevTools endpoint could not be started/accessed from this session, and the Vite server process was not reachable via localhost. Profile-name reload, notification preference reload, Product/Settings invalid and successful form cases, all-dialog viewport/scroll/Escape/focus/cancel behavior, seven routes across desktop/tablet/mobile and light/dark themes, and console/network inspection are therefore **unverified**. No app defect was reproduced and no application code was changed in this review.
- Repository check: `.git` is absent, so `git status`, branch, and remote state are unavailable. No Git initialization, commit, push, or deployment occurred. After browser QA and a tree review, suggested local setup is `git init`, `git add .`, `git commit -m "Initial Nexus Admin Dashboard"`.
- Final command results: `npm run format:check` passed (Prettier: all matched files use its style); `npm run lint` passed; `npm run typecheck` passed; sandboxed `npm run build` first failed because esbuild spawn returned `EPERM`, then the same `npm run build` passed outside the sandbox (Vite 6.4.4, 2,293 modules transformed, no chunk-size warning). No dependencies were installed, and npm/proxy/CA/TLS configuration was not changed.
- Readiness: static quality checks and production build pass; code is ready for local Git setup. Complete the outstanding browser checks before describing the UI as fully reviewed, then verify a deployment preview and nested-route refresh before public deployment. No remote or hosted deployment was created.

