import { webkit } from "playwright";
import { preview } from "vite";
import { existsSync } from "node:fs";

const ROUTES = ["overview", "route", "walkthrough", "ates", "missables", "achievements", "reference"];
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 800 },
];

async function startServer() {
  if (process.env.MOBILE_QA_BASE_URL) {
    const raw = process.env.MOBILE_QA_BASE_URL.split("#")[0];
    return { baseUrl: raw.endsWith("/") ? raw : `${raw}/`, closeServer: async () => {} };
  }
  if (!existsSync("dist/index.html")) {
    throw new Error("dist/index.html not found; run npm run build before test:mobile:webkit.");
  }
  const server = await preview({ preview: { host: "127.0.0.1", port: 4179, strictPort: false } });
  const localUrl = server.resolvedUrls?.local?.find((u) => u.includes("127.0.0.1")) ?? server.resolvedUrls?.local?.[0];
  if (!localUrl) throw new Error("Vite preview did not provide a local URL.");
  const baseUrl = localUrl.includes("/FFIX-Guide") ? localUrl : `${localUrl.replace(/\/$/, "")}/FFIX-Guide/`;
  return {
    baseUrl: baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`,
    closeServer: async () => {
      await new Promise((resolve) => server.httpServer.close(resolve));
    },
  };
}

const { baseUrl, closeServer } = await startServer();
let browser;
const failures = [];
const results = [];

try {
  browser = await webkit.launch({ headless: true });

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: vp,
      hasTouch: true,
      isMobile: true,
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15_000);
    const errors = [];
    page.on("pageerror", (err) => errors.push(String(err)));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    // 1. Every top-level route has zero horizontal overflow in WebKit
    for (const route of ROUTES) {
      await page.goto(`${baseUrl}#${route}`, { waitUntil: "domcontentloaded" });
      await page.locator("main").waitFor({ state: "visible" });
      await page.waitForFunction(() => !document.querySelector(".auth-session-loading"), { timeout: 15_000 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      if (overflow) failures.push(`${vp.width}x${vp.height} #${route}: horizontal overflow`);
    }

    // 2. Dark mode + mobile drawer + full-block treasure tap + scroll-top FAB hidden in drawer
    await page.goto(`${baseUrl}#overview`, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => !document.querySelector(".auth-session-loading"), { timeout: 15_000 });
    await page.locator(".theme-toggle-btn").tap();
    const darkActive = await page.evaluate(() => document.documentElement.getAttribute("data-theme") === "dark");
    if (!darkActive) failures.push(`${vp.width}x${vp.height}: dark mode toggle failed`);

    await page.locator(".mobile-menu").tap();
    await page.locator(".sidebar.is-open").waitFor({ state: "visible" });
    await page.locator(".sidebar.is-open .nav-link", { hasText: "Walkthrough" }).tap();
    await page.locator(".wt-treasure-item").first().waitFor({ state: "visible" });

    const beforeChecked = await page.locator(".wt-treasure-item input[type='checkbox']").first().isChecked();
    await page.locator(".wt-treasure-item").first().tap();
    const afterChecked = await page.locator(".wt-treasure-item input[type='checkbox']").first().isChecked();
    if (beforeChecked === afterChecked) failures.push(`${vp.width}x${vp.height}: treasure block tap did not toggle checkbox`);

    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.locator(".scroll-top-fab").waitFor({ state: "visible" });
    await page.locator(".mobile-menu").tap();
    await page.locator(".sidebar.is-open").waitFor({ state: "visible" });
    const fabDuringDrawer = await page.locator(".scroll-top-fab").count();
    if (fabDuringDrawer !== 0) failures.push(`${vp.width}x${vp.height}: scroll-top-fab remained mounted while mobile drawer was open`);
    await page.locator('.sidebar.is-open button[aria-label="Close navigation"]').tap();
    await page.locator(".sidebar.is-open").waitFor({ state: "hidden" });

    // 3. Item Quick Peek + Global Search + native <dialog> Gate Review + Cloud Sync (if configured)
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator(".wt-item-peek-btn").first().tap();
    await page.locator(".qpeek-dialog").waitFor({ state: "visible" });
    const qpeekFits = await page.evaluate(() => {
      const r = document.querySelector(".qpeek-dialog").getBoundingClientRect();
      return r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
    });
    if (!qpeekFits) failures.push(`${vp.width}x${vp.height}: qpeek-dialog overflowed viewport`);
    await page.locator(".qpeek-close").tap();

    await page.locator(".searchbox-trigger").tap();
    await page.locator(".gsearch-dialog").waitFor({ state: "visible" });
    await page.locator(".gsearch-input").fill("Ozma");
    await page.locator('.gsearch-results button, [role="option"]').first().waitFor({ state: "visible" });
    await page.locator('.gsearch-dialog button[aria-label*="Close" i]').first().tap();

    await page.locator(".mobile-menu").tap();
    await page.locator(".sidebar.is-open .nav-link", { hasText: "Overview" }).tap();
    await page.locator("#current-area").waitFor({ state: "visible" });
    await page.locator("#current-area").selectOption("disc-1.alexandria");
    await page.locator("#current-area").selectOption("disc-1.evil-forest");
    await page.locator("dialog.gate-review-dialog[open]").waitFor({ state: "visible" });
    const gateFits = await page.evaluate(() => {
      const d = document.querySelector("dialog.gate-review-dialog[open]");
      const r = d.getBoundingClientRect();
      return r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
    });
    if (!gateFits) failures.push(`${vp.width}x${vp.height}: gate-review-dialog overflowed viewport`);
    await page.locator("dialog.gate-review-dialog[open] button", { hasText: "Stay in current area" }).tap();

    let cloudSyncChecked = false;
    const signInBtn = page.locator('.cloud-sync-button[aria-label*="Sign in"]');
    if (await signInBtn.count() > 0) {
      await signInBtn.tap();
      await page.locator('.auth-dialog[role="dialog"]').waitFor({ state: "visible" });
      const authFits = await page.evaluate(() => {
        const d = document.querySelector('.auth-dialog[role="dialog"]');
        const r = d.getBoundingClientRect();
        return r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
      });
      if (!authFits) failures.push(`${vp.width}x${vp.height}: auth-dialog overflowed viewport`);
      await page.locator('.auth-dialog[role="dialog"] button[aria-label*="Close" i]').first().tap();
      cloudSyncChecked = true;
    }

    if (errors.length > 0) {
      failures.push(`${vp.width}x${vp.height}: console/page errors: ${errors.join("; ")}`);
    }
    results.push({ viewport: vp, routesChecked: ROUTES.length, darkActive, qpeekFits, gateFits, cloudSyncChecked, errors: errors.length });
    await context.close();
  }
} finally {
  if (browser) await browser.close();
  await closeServer();
}

console.log(JSON.stringify({ engine: "webkit", results, failures }, null, 2));
if (failures.length > 0) {
  process.exit(1);
}
