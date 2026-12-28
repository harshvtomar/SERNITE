import { test, expect } from '@playwright/test';
import { setupApiMocks } from './fixtures/mockApi';

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/web-development',
  '/services/software-development',
  '/services/mobile-app-development',
  '/services/android-app-development',
  '/services/ios-app-development',
  '/services/cloud-computing',
  '/services/ai-ml',
  '/services/ui-ux-design',
  '/services/ecommerce-development',
  '/services/crm-erp-development',
  '/industries',
  '/portfolio',
  '/case-studies',
  '/case-studies/finpulse-treasury-analytics',
  '/projects',
  '/team',
  '/careers',
  '/blog',
  '/blog/architecting-scalable-mern-applications',
  '/testimonials',
  '/faq',
  '/contact',
  '/request-quote',
  '/login',
  '/register',
  '/admin/login',
];

test.describe('Public Route Coverage & Direct Navigation', () => {
  for (const routePath of PUBLIC_ROUTES) {
    test(`loads ${routePath} without uncaught errors and renders main heading`, async ({ page }) => {
      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));

      await setupApiMocks(page);
      const res = await page.goto(routePath, { waitUntil: 'networkidle' });
      expect(res?.status()).toBeLessThan(400);

      const h1 = page.locator('h1').first();
      await expect(h1).toBeVisible();
      expect((await h1.textContent())?.trim().length).toBeGreaterThan(2);

      // Verify images (if any) loaded properly
      const brokenImgs = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img')).filter((img) => img.complete && img.naturalWidth === 0).length
      );
      expect(brokenImgs).toBe(0);

      // Verify direct reload works (SPA fallback)
      await page.reload({ waitUntil: 'networkidle' });
      await expect(page.locator('h1').first()).toBeVisible();

      expect(pageErrors).toEqual([]);
    });
  }

  test('unknown route displays 404 Page Not Found', async ({ page }) => {
    await setupApiMocks(page);
    await page.goto('/this-route-does-not-exist-404', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Page Not Found/i })).toBeVisible();
  });

  test('protected client and admin routes redirect unauthenticated users', async ({ page }) => {
    await setupApiMocks(page);

    await page.goto('/dashboard', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/login/);

    await page.goto('/admin', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/admin\/login/);

    await page.goto('/admin/inquiries', { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});
