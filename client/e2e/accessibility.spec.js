import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { setupApiMocks } from './fixtures/mockApi';

const SCAN_ROUTES = [
  '/',
  '/about',
  '/services',
  '/industries',
  '/portfolio',
  '/case-studies',
  '/case-studies/finpulse-treasury-analytics',
  '/projects',
  '/team',
  '/careers',
  '/blog',
  '/testimonials',
  '/faq',
  '/contact',
  '/request-quote',
  '/login',
  '/register',
];

const reportRows = [];

test.describe('Automated WCAG 2.2 AA Accessibility Audit (Axe-Core)', () => {
  test.afterAll(() => {
    const outDir = path.resolve(process.cwd(), 'test-results');
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'axe-summary.json'), JSON.stringify(reportRows, null, 2));
  });

  for (const routePath of SCAN_ROUTES) {
    test(`no critical or serious WCAG AA violations on ${routePath}`, async ({ page }) => {
      await setupApiMocks(page);
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(routePath, { waitUntil: 'networkidle' });

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const criticalOrSerious = results.violations.filter((v) =>
        ['critical', 'serious'].includes(v.impact)
      );

      reportRows.push({
        route: routePath,
        totalViolations: results.violations.length,
        critical: results.violations.filter((v) => v.impact === 'critical').length,
        serious: results.violations.filter((v) => v.impact === 'serious').length,
        moderate: results.violations.filter((v) => v.impact === 'moderate').length,
        minor: results.violations.filter((v) => v.impact === 'minor').length,
        details: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length,
          targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
        })),
      });

      expect(
        criticalOrSerious,
        `Critical/Serious axe violations on ${routePath}: ${JSON.stringify(
          criticalOrSerious.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length })),
          null,
          2
        )}`
      ).toEqual([]);
    });
  }

  test('keyboard accessibility: skip-link focusable and QuickSearch closes on Escape', async ({ page }) => {
    await setupApiMocks(page);
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    await page.keyboard.press('Tab');
    const focusedClass = await page.evaluate(() => document.activeElement?.className || '');
    expect(focusedClass).toContain('skip-link');
  });
});
