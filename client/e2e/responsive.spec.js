import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { setupApiMocks } from './fixtures/mockApi';

const VIEWPORTS = [
  { name: 'small-mobile-320', width: 320, height: 568 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'large-mobile-430', width: 430, height: 932 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'small-laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'large-desktop-1920', width: 1920, height: 1080 },
];

const CORE_PAGES = ['/', '/services', '/portfolio', '/case-studies/finpulse-treasury-analytics', '/contact', '/request-quote', '/login'];
const SCREENSHOT_DIR = path.resolve(process.cwd(), 'test-results/screenshots');

test.describe('Responsive Layout & Zero Horizontal Overflow (9 Viewports)', () => {
  test.beforeAll(() => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  });

  for (const vp of VIEWPORTS) {
    test(`zero horizontal overflow at ${vp.width}px (${vp.name}) across core pages`, async ({ page }) => {
      await setupApiMocks(page);
      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const routePath of CORE_PAGES) {
        await page.goto(routePath, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${routePath} at ${vp.width}px: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
        ).toBeLessThanOrEqual(overflow.innerWidth + 1);

        // Capture full-page screenshots for representative desktop (1280px) & mobile (375px) viewports
        if (vp.width === 1280 || (vp.width === 375 && ['/', '/contact', '/request-quote', '/case-studies/finpulse-treasury-analytics', '/login'].includes(routePath))) {
          const slug = routePath === '/' ? 'home' : routePath.replace(/^\//, '').replace(/\//g, '_');
          await page.screenshot({
            path: path.join(SCREENSHOT_DIR, `${vp.name}__${slug}.png`),
            fullPage: true,
          });
        }
      }
    });
  }
});
