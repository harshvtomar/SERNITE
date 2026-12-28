# SERNITE — QA Automation, Accessibility & Performance Guide

This guide documents SERNITE's automated testing, CI/CD pipelines, responsive QA, WCAG 2.2 AA accessibility scanning, and Lighthouse performance auditing setup.

---

## 1. How GitHub Actions CI Works

Two workflows live under `.github/workflows/`:

### `.github/workflows/ci.yml`
Runs automatically on pushes to `main`, pull requests targeting `main`, and manual `workflow_dispatch`.
- **Permissions:** `contents: read` (minimum required).
- **Concurrency:** Cancels obsolete in-progress runs for the same ref.
- **Job A — `frontend` (timeout 15m):** Node 22, `npm ci` (cached), `npm test` (Vitest), `npm run build` (Vite), uploads `client/dist`.
- **Job B — `backend` (timeout 10m):** Node 22, `npm ci` (cached), `node --check` syntax validation across `server/src`, `server/scripts`, and `server/tests`, plus `npm test` with `NODE_ENV=test` (never touches production MongoDB).
- **Job C — `e2e-and-a11y` (timeout 25m, depends on `frontend`):** Installs Chromium via Playwright, serves the local production build (`vite preview`), runs all Playwright E2E, 9-viewport responsive, and `@axe-core/playwright` accessibility suites with mocked `/api/*` routes, and uploads `client/playwright-report` and `client/test-results` (screenshots, traces, JSON reports) as CI artifacts (`if: always()`).

### `.github/workflows/lighthouse.yml`
Runs on `client/**` changes to `main`, PRs, or manual `workflow_dispatch` (with optional `target_url` input). Executes Desktop and Mobile Lighthouse audits and uploads HTML/JSON reports under `client/test-results/lighthouse`.

---

## 2. Running Frontend Unit & Component Tests

```bash
cd client
npm ci
npm test
```

Runs Vitest (`vitest run`) with `jsdom` and `@testing-library/react` against `client/src/tests/**/*.test.{js,jsx}`.

---

## 3. Running Backend API, Security & Syntax Tests

```bash
cd server
npm ci
find src scripts tests -name '*.js' -print0 | xargs -0 -n1 node --check
NODE_ENV=test npm test
```

Executes 21 isolated API, RBAC, OAuth validation, rate-limit, honeypot, and schema suites without connecting to the production MongoDB database.

---

## 4. Running Playwright Tests Locally (Mode 1: Local/CI)

Build the frontend first, then run Playwright against the local `vite preview` server with mocked `/api/*` responses:

```bash
cd client
npm run build
npm run test:e2e
```

View the HTML report after execution:

```bash
npx playwright show-report
```

---

## 5. Running Mobile, Desktop & Production Read-Only Tests (Mode 2)

- **All 9 responsive viewports (`320, 375, 390, 430, 768, 1024, 1280, 1440, 1920` px):**
  ```bash
  cd client
  npx playwright test e2e/responsive.spec.js
  ```
- **Read-only production audit against Vercel** (automatically skips mutation tests so no synthetic records are ever written to MongoDB):
  ```bash
  cd client
  npm run test:e2e:prod
  ```

---

## 6. Running Automated Accessibility Scans

```bash
cd client
npm run test:a11y
```

Scans 17 public routes against WCAG 2.0/2.1/2.2 A & AA using `@axe-core/playwright` and writes a JSON breakdown to `client/test-results/axe-summary.json`. Any `critical` or `serious` violation fails the suite.

> **Note:** Automated axe-core checks verify programmatic rules (contrast, landmarks, labels, ARIA, headings) and do not replace manual screen-reader (VoiceOver/NVDA) and full keyboard-only walkthroughs.

---

## 7. Running Lighthouse Audits

- **Against the local production build (3 runs median, desktop & mobile):**
  ```bash
  cd client
  npm run build
  npm run audit:lighthouse
  ```
- **Against the live Vercel deployment:**
  ```bash
  cd client
  LIGHTHOUSE_TARGET_URL=https://sernite-sooty.vercel.app LIGHTHOUSE_RUNS=3 npm run audit:lighthouse
  ```

Reports are saved to `client/test-results/lighthouse/` (`*.html` and `lighthouse-summary-*.json`).

---

## 8. Environment Variables (No Secrets Exposed)

| Variable | Scope | Purpose |
|---|---|---|
| `PLAYWRIGHT_BASE_URL` | Playwright (optional) | Switches Playwright to Mode 2 read-only production mode when set |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` | Playwright (optional) | Custom Chromium binary path (auto-detected if omitted) |
| `LIGHTHOUSE_TARGET_URL` | Lighthouse (optional) | Audits a live URL instead of local `vite preview` |
| `LIGHTHOUSE_RUNS` | Lighthouse (optional) | Number of runs per target for median calculation (default: `3`) |
| `VITE_API_BASE_URL` / `VITE_API_URL` | Frontend | Backend API base URL |
| `VITE_GOOGLE_CLIENT_ID` | Frontend | Google Identity Services OAuth Client ID |
| `MONGODB_URI`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `CLIENT_ORIGIN` | Backend | Configured securely in Render Environment (never committed) |

---

## 9. Interpreting Generated Reports

- **Playwright HTML Report (`client/playwright-report/index.html`):** Per-test pass/fail status, screenshots on failure, and interactive trace viewer (`npx playwright show-trace <trace.zip>`).
- **Playwright JSON (`client/test-results/playwright-results.json`):** Machine-readable summary for CI diagnostics.
- **Responsive Screenshots (`client/test-results/screenshots/`):** Full-page desktop (1280px) and mobile (375px) screenshots of core conversion pages.
- **Axe Summary (`client/test-results/axe-summary.json`):** Per-route violation counts grouped by `critical`, `serious`, `moderate`, and `minor`.
- **Lighthouse Reports (`client/test-results/lighthouse/`):** Median scores and Core Web Vitals (`FCP`, `LCP`, `TBT`, `CLS`, `Speed Index`) per route and form factor.

---

## 10. Reproducing Failures Locally

1. Run a single failing Playwright spec with trace enabled:
   ```bash
   cd client
   npx playwright test e2e/functional.spec.js --trace on
   ```
2. Open the saved trace archive:
   ```bash
   npx playwright show-trace test-results/<test-folder>/trace.zip
   ```
3. Run backend syntax or API checks in isolation:
   ```bash
   cd server && NODE_ENV=test npm test
   ```
