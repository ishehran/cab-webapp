const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const baseUrl = process.argv[2] || "http://127.0.0.1:4173";
const outputPath =
  process.argv[3] ||
  path.resolve(__dirname, "../docs/archive/screenshots/exam-refresh/post-patch-main-1707x906.png");

async function run() {
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1707, height: 906 } });

  await page.goto(`${baseUrl}/exam`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "I am ready to begin" }).click();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: outputPath, fullPage: false });

  await browser.close();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
