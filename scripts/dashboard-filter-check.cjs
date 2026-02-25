const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const baseUrl = process.argv[2] || process.env.BASE_URL || "http://127.0.0.1:3000";
const targetUrl = `${baseUrl}/dashboard`;
const expectedActiveBg = "rgb(236, 91, 19)";

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function normalizeText(value) {
  return value.trim().toLowerCase();
}

async function readConsoleIssues(page, routeLabel, issues) {
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      issues.push(`[${routeLabel}] [console:error] ${msg.text()}`);
    }
  });

  page.on("pageerror", (err) => {
    issues.push(`[${routeLabel}] [pageerror] ${String(err)}`);
  });

  page.on("requestfailed", (req) => {
    const failure = req.failure();
    issues.push(
      `[${routeLabel}] [requestfailed] ${req.url()} :: ${
        failure ? failure.errorText : "unknown"
      }`,
    );
  });
}

async function getButtonStyles(page, label) {
  return page.evaluate((buttonLabel) => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const button = buttons.find(
      (node) => node.textContent && node.textContent.trim().toLowerCase() === buttonLabel,
    );
    if (!button) {
      return null;
    }
    const computed = window.getComputedStyle(button);
    return {
      backgroundColor: computed.backgroundColor,
      color: computed.color,
      text: button.textContent?.trim() || "",
    };
  }, normalizeText(label));
}

async function clickFilter(page, label) {
  const buttons = page.getByRole("button", { name: new RegExp(`^${label}$`, "i") });
  await buttons.first().click();
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await context.newPage();
  const issues = [];
  const failures = [];
  const screenshotDir = path.resolve(__dirname, "../docs/archive/screenshots/latest");
  ensureDir(screenshotDir);

  await readConsoleIssues(page, "/dashboard", issues);

  await page.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1100);

  const labels = ["All", "Pending", "Done"];

  for (const label of labels) {
    await clickFilter(page, label);
    await page.waitForTimeout(250);
    const styles = await getButtonStyles(page, label);

    if (!styles) {
      failures.push(`Could not find filter button: ${label}`);
      continue;
    }

    if (styles.backgroundColor !== expectedActiveBg) {
      failures.push(
        `${label} active background mismatch. Expected ${expectedActiveBg}, got ${styles.backgroundColor}`,
      );
    }

    const screenshotPath = path.join(
      screenshotDir,
      `dashboard-filter-${label.toLowerCase()}.png`,
    );
    await page.screenshot({ path: screenshotPath, fullPage: true });
  }

  await page.close();
  await context.close();
  await browser.close();

  if (issues.length > 0) {
    console.log("Console/network issues found:");
    for (const issue of issues) {
      console.log(issue);
    }
  } else {
    console.log("No console/page/request issues during filter checks.");
  }

  if (failures.length > 0) {
    console.log("Filter style assertions failed:");
    for (const failure of failures) {
      console.log(`- ${failure}`);
    }
    process.exit(1);
  }

  console.log(
    `Filter style assertions passed. Screenshots written to ${screenshotDir}`,
  );
  process.exit(issues.length > 0 ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
