/**
 * Phase 7 — Automated 30-Page Live Production Screenshot Capture (Playwright)
 * Prerequisite: npm install -D playwright && npx playwright install chromium
 * Usage:
 *   node scripts/capture_30_screenshots.mjs \
 *     --frontend=https://your-site.vercel.app \
 *     --user-email=client@sernite.com --user-pass=... \
 *     --admin-email=admin@sernite.com --admin-pass=...
 */
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, '').split('=');
    return [k, v.join('=')];
  })
);

const FRONTEND = (args.frontend || process.env.FRONTEND_URL || '').replace(/\/$/, '');
const USER_EMAIL = args['user-email'] || 'client@sernite.com';
const USER_PASS = args['user-pass'] || process.env.SEED_USER_PASSWORD;
const ADMIN_EMAIL = args['admin-email'] || 'admin@sernite.com';
const ADMIN_PASS = args['admin-pass'] || process.env.SEED_ADMIN_PASSWORD;

if (!FRONTEND || !USER_PASS || !ADMIN_PASS) {
  console.error('Missing required args: --frontend, --user-pass, --admin-pass');
  process.exit(1);
}

const outDir = path.resolve('submission/screenshots');
fs.mkdirSync(outDir, { recursive: true });

const PAGES = [
  ['01_homepage.png', '/', 'Page 1: Home Page', 'public'],
  ['02_about.png', '/about', 'Page 2: About Us', 'public'],
  ['03_services.png', '/services', 'Page 3: Our Services', 'public'],
  ['04_industries.png', '/industries', 'Page 4: Industries We Serve', 'public'],
  ['05_contact.png', '/contact', 'Page 5: Contact Us', 'public'],
  ['06_web_development.png', '/services/web-development', 'Page 6: Web Development Services', 'public'],
  ['07_software_development.png', '/services/software-development', 'Page 7: Software Development Services', 'public'],
  ['08_mobile_app_development.png', '/services/mobile-app-development', 'Page 8: Mobile App Development', 'public'],
  ['09_android_app_development.png', '/services/android-app-development', 'Page 9: Android App Development', 'public'],
  ['10_ios_app_development.png', '/services/ios-app-development', 'Page 10: iOS App Development', 'public'],
  ['11_cloud_computing.png', '/services/cloud-computing', 'Page 11: Cloud Computing Services', 'public'],
  ['12_ai_ml.png', '/services/ai-ml', 'Page 12: Artificial Intelligence & Machine Learning', 'public'],
  ['13_ui_ux_design.png', '/services/ui-ux-design', 'Page 13: UI/UX Design Services', 'public'],
  ['14_ecommerce_development.png', '/services/ecommerce-development', 'Page 14: E-commerce Development', 'public'],
  ['15_crm_erp_development.png', '/services/crm-erp-development', 'Page 15: Custom CRM & ERP Development', 'public'],
  ['16_portfolio.png', '/portfolio', 'Page 16: Our Portfolio', 'public'],
  ['17_case_studies.png', '/case-studies', 'Page 17: Case Studies', 'public'],
  ['18_projects.png', '/projects', 'Page 18: Our Projects', 'public'],
  ['19_team.png', '/team', 'Page 19: Our Team', 'public'],
  ['20_careers.png', '/careers', 'Page 20: Careers / Job Opportunities', 'public'],
  ['21_blog_listing.png', '/blog', 'Page 21: Blog Listing', 'public'],
  ['22_blog_details.png', '/blog/architecting-scalable-mern-applications', 'Page 22: Blog Details', 'public'],
  ['23_testimonials.png', '/testimonials', 'Page 23: Testimonials', 'public'],
  ['24_faq.png', '/faq', 'Page 24: Frequently Asked Questions', 'public'],
  ['25_request_quote.png', '/request-quote', 'Page 25: Request a Quote', 'public'],
  ['26_register.png', '/register', 'Page 26: User Registration', 'public'],
  ['27_login.png', '/login', 'Page 27: User Login', 'public'],
  ['28_user_dashboard.png', '/dashboard', 'Page 28: User Dashboard', 'user'],
  ['29_admin_dashboard.png', '/admin', 'Page 29: Admin Dashboard', 'admin'],
  ['30_manage_inquiries.png', '/admin/inquiries', 'Page 30: Manage Contact Inquiries', 'admin'],
];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();

const indexRows = ['# Screenshot Index — Sernite 30-Page Website\n', '| # | Page | Filename | Production URL |', '|---|---|---|---|'];

for (let i = 0; i < PAGES.length; i++) {
  const [file, route, label, authMode] = PAGES[i];
  if (authMode === 'user') {
    await page.goto(`${FRONTEND}/login`, { waitUntil: 'networkidle' });
    await page.fill('#login-email', USER_EMAIL);
    await page.fill('#login-password', USER_PASS);
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard', { timeout: 15000 });
  } else if (authMode === 'admin' && route === '/admin') {
    await page.goto(`${FRONTEND}/admin/login`, { waitUntil: 'networkidle' });
    await page.fill('#admin-email', ADMIN_EMAIL);
    await page.fill('#admin-password', ADMIN_PASS);
    await page.click('button[type="submit"]');
    await page.waitForURL('**/admin', { timeout: 15000 });
  } else {
    await page.goto(`${FRONTEND}${route}`, { waitUntil: 'networkidle' });
  }
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(outDir, file), fullPage: true });
  indexRows.push(`| ${i + 1} | ${label} | \`screenshots/${file}\` | ${FRONTEND}${route} |`);
  console.log(`Captured ${file}`);
}

fs.writeFileSync(path.resolve('submission/SCREENSHOT_INDEX.md'), indexRows.join('\n') + '\n');
await browser.close();
console.log('All 30 screenshots captured and SCREENSHOT_INDEX.md updated.');
