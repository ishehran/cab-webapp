const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const baseUrl = process.argv[2] || process.env.BASE_URL || "http://127.0.0.1:4173";
const screenshotDir = path.resolve(__dirname, "../docs/archive/screenshots/latest");
const outputPath = path.join(screenshotDir, "dashboard-current-latest.png");

fs.mkdirSync(screenshotDir, { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await context.newPage();

  await page.goto(`${baseUrl}/dashboard`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1300);
  await page.screenshot({ path: outputPath, fullPage: true });

  await page.close();
  await context.close();
  await browser.close();

  console.log(`Saved screenshot: ${outputPath}`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
