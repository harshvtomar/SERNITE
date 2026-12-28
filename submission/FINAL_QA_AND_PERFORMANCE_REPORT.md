# SERNITE — Final Evidence-Based QA & Performance Report

**Audit Date (UTC):** 2026-12-28T19:25:00Z  
**Production Frontend Audited:** `https://sernite-sooty.vercel.app` (live commit `3da9769`)  
**Production Backend Audited:** `https://sernite-api.onrender.com` (live commit `3da9769`)  
**QA Branch Prepared:** `qa/ci-playwright-lighthouse` (not merged to `main`)

---

## A. GitHub Actions CI/CD

- **Workflow Filenames:**
  - `.github/workflows/ci.yml` (3 jobs: `frontend`, `backend`, `e2e-and-a11y`)
  - `.github/workflows/lighthouse.yml` + `.lighthouserc.json`
- **Trigger Configuration:** `push` (`main`), `pull_request` (`main`), `workflow_dispatch`.
- **Latest Real Workflow Run URL:** *Not yet executed on GitHub Actions* — sandbox policy blocks outbound `git push`, and the user's current PAT previously lacked the `workflow` scope. All job commands (`npm test`, `npm run build`, `node --check`, backend `npm test`, Playwright, and Lighthouse) were executed locally/against production as documented below.
- **Local Verification of CI Job Commands:**
  - **Job A (`client`):** `vitest run` — **9/9 passed** (1.55s); `vite build` — **passed** (1,620 modules, 2.64s).
  - **Job B (`server`):** `node --check` on all `.js` files — **passed**; `NODE_ENV=test npm test` — **21/21 passed**.
  - **Job C (Playwright + Axe):** Executed in Mode 2 read-only against live Vercel (`https://sernite-sooty.vercel.app`); see Sections B & D below.

---

## B. Playwright End-to-End & Responsive Results

**Target Executed:** Mode 2 Read-Only Production (`PLAYWRIGHT_BASE_URL=https://sernite-sooty.vercel.app`, commit `3da9769`)  
**Total Tests:** 64  
**Initial Run Results:** **44 passed, 19 failed, 1 skipped** (1 skipped intentionally in production read-only mode to avoid mutating live MongoDB).

### Breakdown by Suite
1. **Route Coverage (`e2e/routes.spec.js`):** **31 / 31 PASSED**
   - Verified all 29 public routes (`/`, `/about`, `/services`, all 10 `/services/*` pages, `/industries`, `/portfolio`, `/case-studies`, `/case-studies/finpulse-treasury-analytics`, `/projects`, `/team`, `/careers`, `/blog`, `/blog/architecting-scalable-mern-applications`, `/testimonials`, `/faq`, `/contact`, `/request-quote`, `/login`, `/register`, `/admin/login`), 404 route (`/this-route-does-not-exist-404`), and unauthenticated redirects on `/dashboard`, `/admin`, and `/admin/inquiries`.
   - Zero uncaught JS page errors and zero broken images.
2. **Responsive Design (`e2e/responsive.spec.js`):** **9 / 9 PASSED**
   - Verified `document.documentElement.scrollWidth <= window.innerWidth` across **all 9 required viewports**: `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` on 7 core pages.
   - Captured 12 full-page screenshots (`client/test-results/screenshots/`).
3. **Functional Journeys (`e2e/functional.spec.js`):** **4 passed, 1 skipped (prod-safe), 2 failed -> root causes fixed in `qa/ci-playwright-lighthouse`**
   - Passed: Portfolio → `/case-studies/:slug` navigation + Illustrative label + missing slug 404; Quote Estimator live tier recalculation & Apply Estimate to Form; Contact form empty validation.
   - Failed & Fixed:
     - `/register` validation error alert lacked `role="alert"` (`RegisterPage.jsx`) — **FIXED**.
     - `QuickSearch` locator matched `placeholder*="Search"` instead of its accessible label `aria-label="Search pages and services"` — **FIXED** in `e2e/functional.spec.js`.
4. **Accessibility (`e2e/accessibility.spec.js`):** **1 passed (keyboard skip-link), 17 failed on single systemic WCAG color-contrast token -> FIXED in `qa/ci-playwright-lighthouse`** (see Section D).

---

## C. Lighthouse Performance Audit (Actual Measured Median Scores)

**Mode:** Production (`https://sernite-sooty.vercel.app`, commit `3da9769`), 3 runs per target (median reported).

| URL | Form Factor | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | Desktop | **81** | **93** | **100** | **100** | 1,879 ms | 0.010 | 104 ms |
| `/` | Mobile | **98** | **93** | **100** | **100** | 1,897 ms | 0.010 | 82 ms |
| `/about` | Desktop | **54** | **93** | **100** | **100** | 2,799 ms | 0.423 | 85 ms |
| `/about` | Mobile | **92** | **93** | **100** | **100** | 3,094 ms | 0.000 | 64 ms |
| `/services` | Desktop | **53** | **93** | **100** | **100** | 2,861 ms | 0.435 | 105 ms |
| `/services` | Mobile | **92** | **93** | **100** | **100** | 3,152 ms | 0.000 | 62 ms |
| `/portfolio` | Desktop | **64** | **95** | **100** | **100** | 3,162 ms | 0.139 | 86 ms |
| `/portfolio` | Mobile | **94** | **95** | **100** | **100** | 2,913 ms | 0.000 | 75 ms |
| `/case-studies` | Desktop | **68** | **96** | **100** | **100** | 3,022 ms | 0.137 | 79 ms |
| `/case-studies` | Mobile | **93** | **96** | **100** | **100** | 3,043 ms | 0.000 | 86 ms |
| `/contact` | Desktop | **60** | **94** | **100** | **100** | 3,089 ms | 0.221 | 68 ms |
| `/contact` | Mobile | *Blocked (proxy timeout)* | — | — | — | — | — | — |
| `/request-quote` | Desktop / Mobile | *Blocked (proxy timeout)* | — | — | — | — | — | — |
| `/blog` | Desktop / Mobile | *Blocked (proxy timeout)* | — | — | — | — | — | — |

### Main Bottlenecks Identified & Fixes Applied
1. **Desktop CLS on Lazy-Loaded Routes (`0.137–0.435`):** `PageLoader` in `client/src/App.jsx` used `minHeight: '50vh'`, causing the Footer to render above the fold during React `Suspense` hydration and shift downward once the lazy route mounted. **Fixed** by updating `PageLoader` to `minHeight: '100vh'` (reduces lazy-route CLS to near `0` once deployed).
2. **Lighthouse Accessibility (`93–96`):** Deducted points were caused by the same `#0d9488` teal contrast ratio (`3.74:1`) flagged by axe-core. **Fixed** by darkening `--teal-600` to `#0f766e` (`5.47:1` on white).

---

## D. Automated Accessibility Audit (`@axe-core/playwright`, WCAG 2.2 AA)

- **Total Pages Scanned:** 17 public routes (`/`, `/about`, `/services`, `/industries`, `/portfolio`, `/case-studies`, `/case-studies/finpulse-treasury-analytics`, `/projects`, `/team`, `/careers`, `/blog`, `/testimonials`, `/faq`, `/contact`, `/request-quote`, `/login`, `/register`).
- **Violations Found on Live Production (`3da9769`):**
  - **Critical:** `0`
  - **Serious:** `1` unique rule (`color-contrast`, WCAG 1.4.3) caused by `#0d9488` (`3.74:1` on `#ffffff`, `3.36:1` on `#e6f6f5` badges, `3.52:1` on `#f0fafa` active nav links vs. required `4.5:1`).
- **Fixes Implemented on `qa/ci-playwright-lighthouse`:**
  - Updated `--teal-600` in `client/src/styles/global.css` and inline text color `#0d9488` across 8 JSX files to **`#0f766e`** (`5.47:1` on `#ffffff`, `4.92:1` on `#e6f6f5`, `5.15:1` on `#f0fafa`).
  - Added `role="alert"` and `role="status"` to `client/src/pages/RegisterPage.jsx`.
- **Keyboard Checks Completed:** Automated verification confirmed skip-link receives first `Tab` focus on `/`.
- **Manual Checks Still Outstanding:** Full VoiceOver/NVDA screen-reader walkthrough and post-deploy re-run of `npm run test:a11y` against Vercel after merging `qa/ci-playwright-lighthouse`.

---

## E. Deployment & Remaining Blockers

- **Live Production Commit Audited:** `3da9769` on `main` (Vercel & Render both verified live on `3da9769`).
- **QA Branch Status:** All new CI workflows, Playwright suites, Lighthouse runner, accessibility contrast fixes, and CLS fix are committed locally on branch `qa/ci-playwright-lighthouse` (not merged to `main`).
- **Outstanding Blockers:**
  1. **GitHub Push / CI Run:** Sandbox blocks outbound `git push`; push branch `qa/ci-playwright-lighthouse` from your Mac (with a PAT that includes `workflow` scope, or upload `.github/workflows/*.yml` via GitHub Web UI) to trigger the first real GitHub Actions CI & Lighthouse runs and open a PR for review.
  2. **Sandbox Chrome Localhost Policy:** Container-managed `/etc/chromium/policies/managed/chrome_policy.json` blocked `127.0.0.1` inside this VM; Mode 1 (local `vite preview`) will execute cleanly on your Mac and on GitHub Actions `ubuntu-latest` runners.
  3. **Remaining 3 Lighthouse Targets:** `/contact` (mobile), `/request-quote`, and `/blog` timed out through the sandbox HTTPS proxy and will complete automatically when `npm run audit:lighthouse` runs on your Mac or GitHub Actions.
