import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { createServer as createTcpServer } from "node:net";
import { createServer } from "vite";

const routes = ["overview", "route", "walkthrough", "ates", "missables", "achievements", "reference"];
const routeLabels = {
  overview: "Overview",
  route: "Route Map",
  walkthrough: "Walkthrough",
  ates: "ATE Tracker",
  missables: "Missables",
  achievements: "Achievements",
  reference: "Reference",
};
const viewports = [320, 375, 768, 1024, 1440];
const axeWidths = new Set([320, 768, 1440]);
const port = await new Promise((resolve, reject) => {
  const probe = createTcpServer();
  probe.once("error", reject);
  probe.listen(0, "127.0.0.1", () => {
    const address = probe.address();
    probe.close((error) => error ? reject(error) : resolve(address.port));
  });
});
const server = await createServer({ server: { host: "127.0.0.1", port, strictPort: true } });
let browser;

try {
  await server.listen();
  const baseUrl = server.resolvedUrls?.local?.[0];
  if (!baseUrl) throw new Error("Vite did not provide a local preview URL.");

  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  let failureCount = 0;

  for (const width of viewports) {
    const page = await context.newPage();
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(`${baseUrl}#${route}`, { waitUntil: "networkidle" });
      await page.locator(".breadcrumb strong").getByText(routeLabels[route], { exact: true }).waitFor({ state: "visible", timeout: 10_000 });
      await page.evaluate("document.fonts.ready");
      const layout = await page.evaluate(`({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      })`);
      const overflow = layout.document > layout.viewport;
      if (overflow) failureCount += 1;
      if (!layout.reducedMotion || layout.scrollBehavior !== "auto") failureCount += 1;

      if (axeWidths.has(width)) {
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        const violations = results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.length,
          examples: violation.nodes.slice(0, 3).map((node) => ({
            target: node.target,
            failure: node.failureSummary?.split("\n").slice(1).join(" ").trim(),
          })),
        }));
        failureCount += violations.reduce((total, violation) => total + violation.nodes, 0);
        console.log(JSON.stringify({ route, width, overflow, reducedMotion: layout.reducedMotion, scrollBehavior: layout.scrollBehavior, violations }));
      } else {
        console.log(JSON.stringify({ route, width, overflow, reducedMotion: layout.reducedMotion, scrollBehavior: layout.scrollBehavior }));
      }
    }
    await page.close();
  }

  await context.close();
  if (failureCount > 0) {
    console.error(`Accessibility audit found ${failureCount} violation or layout instance(s).`);
    process.exitCode = 1;
  } else {
    console.log(`Accessibility audit passed on ${routes.length} routes at ${viewports.length} widths.`);
  }
} finally {
  if (browser) await browser.close();
  await server.close();
}
