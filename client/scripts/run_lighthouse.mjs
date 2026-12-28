#!/usr/bin/env node
/**
 * Runs real Lighthouse Desktop & Mobile audits against either:
 *  - LIGHTHOUSE_TARGET_URL (e.g. https://sernite-sooty.vercel.app) for production audits
 *  - Local `vite preview` server serving `client/dist` (default)
 *
 * Writes JSON summary + individual HTML reports to client/test-results/lighthouse/
 */

import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import lighthouse from 'lighthouse';
import { launch as launchChrome } from 'chrome-launcher';

const TARGET_BASE = (process.env.LIGHTHOUSE_TARGET_URL || '').replace(/\/+$/, '');
const RUNS = Math.max(1, Number(process.env.LIGHTHOUSE_RUNS || 3));
const ROUTES = (process.env.LIGHTHOUSE_ROUTES || '/,/about,/services,/portfolio,/case-studies,/contact,/request-quote,/blog')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const OUT_DIR = path.resolve(process.cwd(), 'test-results/lighthouse');
fs.mkdirSync(OUT_DIR, { recursive: true });

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round(((sorted[mid - 1] + sorted[mid]) / 2) * 10) / 10;
}

async function waitForUrl(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function runAudit(chromePort, url, formFactor) {
  const isDesktop = formFactor === 'desktop';
  const config = {
    extends: 'lighthouse:default',
    settings: {
      formFactor,
      screenEmulation: isDesktop
        ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }
        : { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false },
      throttlingMethod: 'simulate',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    },
  };
  const runnerResult = await lighthouse(url, { port: chromePort, output: ['json', 'html'], logLevel: 'error' }, config);
  const lhr = runnerResult.lhr;
  return {
    scores: {
      performance: Math.round((lhr.categories.performance.score || 0) * 100),
      accessibility: Math.round((lhr.categories.accessibility.score || 0) * 100),
      bestPractices: Math.round((lhr.categories['best-practices'].score || 0) * 100),
      seo: Math.round((lhr.categories.seo.score || 0) * 100),
    },
    metrics: {
      fcpMs: Math.round(lhr.audits['first-contentful-paint']?.numericValue || 0),
      lcpMs: Math.round(lhr.audits['largest-contentful-paint']?.numericValue || 0),
      tbtMs: Math.round(lhr.audits['total-blocking-time']?.numericValue || 0),
      cls: Number((lhr.audits['cumulative-layout-shift']?.numericValue || 0).toFixed(3)),
      siMs: Math.round(lhr.audits['speed-index']?.numericValue || 0),
    },
    html: runnerResult.report[1],
  };
}

async function main() {
  let previewProc = null;
  let baseUrl = TARGET_BASE;

  if (!baseUrl) {
    baseUrl = 'http://127.0.0.1:4174';
    previewProc = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4174', '--strictPort'], {
      stdio: 'ignore',
      cwd: process.cwd(),
    });
    await waitForUrl(baseUrl);
  }

  const chromePath =
    process.env.CHROME_PATH ||
    ['/usr/bin/chromium', '/usr/bin/google-chrome', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));

  const chrome = await launchChrome({
    chromePath,
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', ...(process.env.LIGHTHOUSE_IGNORE_CERT_ERRORS === 'true' ? ['--ignore-certificate-errors'] : [])],
  });

  const summary = {
    timestamp: new Date().toISOString(),
    targetBase: baseUrl,
    runsPerTarget: RUNS,
    results: [],
  };

  try {
    for (const route of ROUTES) {
      const fullUrl = `${baseUrl}${route}`;
      const slug = route === '/' ? 'home' : route.replace(/^\//, '').replace(/\//g, '_');

      for (const formFactor of ['desktop', 'mobile']) {
        const samples = [];
        let lastHtml = '';
        for (let i = 0; i < RUNS; i++) {
          const r = await runAudit(chrome.port, fullUrl, formFactor);
          samples.push(r);
          lastHtml = r.html;
        }

        const med = {
          route,
          url: fullUrl,
          formFactor,
          performance: median(samples.map((s) => s.scores.performance)),
          accessibility: median(samples.map((s) => s.scores.accessibility)),
          bestPractices: median(samples.map((s) => s.scores.bestPractices)),
          seo: median(samples.map((s) => s.scores.seo)),
          fcpMs: median(samples.map((s) => s.metrics.fcpMs)),
          lcpMs: median(samples.map((s) => s.metrics.lcpMs)),
          tbtMs: median(samples.map((s) => s.metrics.tbtMs)),
          cls: median(samples.map((s) => s.metrics.cls)),
          siMs: median(samples.map((s) => s.metrics.siMs)),
        };

        summary.results.push(med);
        fs.writeFileSync(path.join(OUT_DIR, `${slug}-${formFactor}.html`), lastHtml);
        console.log(
          `[LH ${formFactor.padEnd(7)}] ${route.padEnd(16)} Perf:${med.performance} A11y:${med.accessibility} BP:${med.bestPractices} SEO:${med.seo} | LCP:${med.lcpMs}ms CLS:${med.cls} TBT:${med.tbtMs}ms`
        );
      }
    }

    const modeTag = TARGET_BASE ? 'production' : 'local';
    fs.writeFileSync(path.join(OUT_DIR, `lighthouse-summary-${modeTag}.json`), JSON.stringify(summary, null, 2));
  } finally {
    await chrome.kill();
    if (previewProc) previewProc.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error('Lighthouse audit failed:', err);
  process.exit(1);
});
