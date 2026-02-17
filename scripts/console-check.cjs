const { chromium } = require('playwright');

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:3000';
const paths = ['/', '/dashboard'];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const issues = [];

  for (const path of paths) {
    const url = `${baseUrl}${path}`;
    const page = await context.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        issues.push(`[${path}] [console:error] ${msg.text()}`);
      }
    });

    page.on('pageerror', (err) => {
      issues.push(`[${path}] [pageerror] ${String(err)}`);
    });

    page.on('requestfailed', (req) => {
      const failure = req.failure();
      issues.push(
        `[${path}] [requestfailed] ${req.url()} :: ${failure ? failure.errorText : 'unknown'}`,
      );
    });

    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1200);
    await page.close();
  }

  await context.close();
  await browser.close();

  if (issues.length === 0) {
    console.log('Console check passed: no browser console/page/request errors on / and /dashboard');
    process.exit(0);
  }

  console.log('Console check found issues:');
  for (const issue of issues) {
    console.log(issue);
  }
  process.exit(1);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
