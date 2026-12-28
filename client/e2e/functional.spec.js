import { test, expect } from '@playwright/test';
import { setupApiMocks } from './fixtures/mockApi';

const isProdReadOnly = Boolean(process.env.PLAYWRIGHT_BASE_URL);

test.describe('Critical Functional User Journeys', () => {
  test('navigation, Quick Search (Ctrl+K & Escape), dark mode toggle, and footer links', async ({ page }) => {
    await setupApiMocks(page);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    // Footer mailto & zero generic social links
    const emailLink = page.locator('footer a[href="mailto:hello@sernite.com"]');
    await expect(emailLink).toBeVisible();
    const genericSocials = await page.locator('footer a[href="https://linkedin.com"], footer a[href="https://github.com"], footer a[href="https://x.com"]').count();
    expect(genericSocials).toBe(0);

    // Quick Search via keyboard shortcut Ctrl+K and close via Escape
    await page.keyboard.press('Control+k');
    const searchInput = page.getByRole('textbox', { name: /search pages and services/i });
    await expect(searchInput).toBeVisible();
    await searchInput.fill('Cloud');
    await page.keyboard.press('Escape');
    await expect(searchInput).toBeHidden();

    // Dark mode toggle
    const themeBtn = page.getByRole('button', { name: /theme|dark|light/i }).first();
    if (await themeBtn.isVisible()) {
      const before = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
      await themeBtn.click();
      const after = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
      expect(after).not.toBe(before);
    }
  });

  test('portfolio -> individual case study detail navigation & illustrative labels + missing slug 404', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/portfolio', { waitUntil: 'networkidle' });
    await expect(page.getByText(/Illustrative Project — Demonstration Portfolio/i).first()).toBeVisible();

    await page.locator('a[href^="/case-studies/"]').first().click();
    await expect(page).toHaveURL(/\/case-studies\/.+/);
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByText(/Illustrative Project — Demonstration Portfolio/i).first()).toBeVisible();

    // Missing case study slug renders 404 state
    await page.goto('/case-studies/non-existent-slug-check', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Case Study Not Found/i })).toBeVisible();
  });

  test('quote estimator recalculates live and applies estimate to form', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/request-quote', { waitUntil: 'networkidle' });

    const tierSelect = page.getByLabel(/Complexity Tier/i);
    await tierSelect.selectOption('Enterprise');
    await page.getByRole('button', { name: /Apply Estimate to Form/i }).click();

    const reqField = page.getByLabel(/Specific Technical/i);
    await expect(reqField).toHaveValue(/Estimated tier: Enterprise/i);
  });

  test('contact form client validation blocks empty submission', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/contact', { waitUntil: 'networkidle' });

    await page.getByRole('button', { name: /Submit Inquiry/i }).click();
    await expect(page.getByRole('alert')).toContainText(/full name/i);
  });

  test('contact form mocked submission success & backend failure handling (Local/CI only)', async ({ page }) => {
    test.skip(isProdReadOnly, 'Skipped in production read-only mode to avoid mutating live database.');

    // Success path with mocked API
    await setupApiMocks(page, { forceMock: true, failContact: false });
    await page.goto('/contact', { waitUntil: 'networkidle' });
    await page.getByLabel(/Full Name/i).fill('QA Test User');
    await page.getByLabel(/Work Email/i).fill('qa@example.com');
    await page.getByLabel(/Subject/i).fill('Automated QA Verification');
    await page.getByLabel(/Message/i).fill('Verifying contact form submission with mocked persistence confirmation.');
    await page.getByRole('button', { name: /Submit Inquiry/i }).click();
    await expect(page.getByRole('status')).toContainText(/saved/i);

    // Error path with mocked 503 failure
    await page.unrouteAll();
    await setupApiMocks(page, { forceMock: true, failContact: true });
    await page.goto('/contact', { waitUntil: 'networkidle' });
    await page.getByLabel(/Full Name/i).fill('QA Error User');
    await page.getByLabel(/Work Email/i).fill('qa@example.com');
    await page.getByLabel(/Subject/i).fill('Outage Verification');
    await page.getByLabel(/Message/i).fill('Verifying error alert renders when backend returns HTTP 503.');
    await page.getByRole('button', { name: /Submit Inquiry/i }).click();
    await expect(page.getByRole('alert')).toContainText(/unavailable/i);
  });

  test('login and registration validation checks', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/login', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Sign In/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    await page.goto('/register', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: /Create Account/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();
  });
});
