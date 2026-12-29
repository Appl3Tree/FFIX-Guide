import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function resolveSafeAuthOrigin(rawAuthDomain?: string): string {
  const cleaned = (rawAuthDomain ?? "").trim().replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
  if (
    cleaned &&
    !/^replace-me(?:\.|$)/i.test(cleaned) &&
    /^[a-z0-9.-]+(?::\d+)?$/i.test(cleaned)
  ) {
    return `https://${cleaned}`;
  }
  return "https://ff-guides.firebaseapp.com";
}

function cspHtmlPlugin(isDev: boolean, isEmulator: boolean, authDomain?: string): Plugin {
  const authOrigin = resolveSafeAuthOrigin(authDomain);
  const scriptSrc = [
    "'self'",
    ...(isDev ? ["'unsafe-inline'"] : []),
    "https://apis.google.com",
  ].join(" ");
  const styleSrc = [
    "'self'",
    ...(isDev ? ["'unsafe-inline'"] : []),
  ].join(" ");
  const connectSrc = [
    "'self'",
    ...(isDev ? ["ws://localhost:*", "ws://127.0.0.1:*"] : []),
    ...(isEmulator ? ["http://127.0.0.1:*", "http://localhost:*"] : []),
    "https://firestore.googleapis.com",
    "https://identitytoolkit.googleapis.com",
    "https://securetoken.googleapis.com",
    "https://www.googleapis.com",
    authOrigin,
  ].join(" ");
  const frameSrc = `'self' ${authOrigin} https://accounts.google.com`;
  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    `style-src ${styleSrc}`,
    "font-src 'self'",
    "img-src 'self' data:",
    `connect-src ${connectSrc}`,
    `frame-src ${frameSrc}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");

  return {
    name: "ffix-strict-csp",
    transformIndexHtml(html) {
      return html.replace(
        /<meta\s+http-equiv="Content-Security-Policy"[\s\S]*?\/>/i,
        `<meta http-equiv="Content-Security-Policy" content="${csp}" />`,
      );
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const isDev = command === "serve";
  const isEmulator = mode === "emulator" && env.VITE_USE_FIREBASE_EMULATORS === "true";
  const authDomain = env.VITE_FIREBASE_AUTH_DOMAIN || process.env.VITE_FIREBASE_AUTH_DOMAIN;

  return {
    plugins: [react(), cspHtmlPlugin(isDev, isEmulator, authDomain)],
    base: "/FFIX-Guide/",
    build: {
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("/node_modules/react/") || id.includes("/node_modules/react-dom/") || id.includes("/node_modules/scheduler/") || id.includes("/node_modules/lucide-react/")) {
              return "vendor";
            }
            if (id.endsWith("/src/data/playerCopyOverrides.ts")) return "player-copy-overrides";
            if (id.endsWith("/src/data/missables.ts")) return "missables-data";
            if (id.endsWith("/src/data/guide.ts")) return "guide-data";
            if (
              id.endsWith("/src/data/progression.ts") ||
              id.endsWith("/src/data/ates.ts") ||
              id.endsWith("/src/data/chocobo.ts") ||
              id.endsWith("/src/data/excalibur2.ts")
            ) {
              return "progression-data";
            }
            if (id.endsWith("/src/data/itemCatalogIndex.ts")) return "item-catalog";
            if (id.endsWith("/src/data/enemyEncountersData.ts")) return "enemy-encounters";
            if (id.endsWith("/src/data/enemyRecordsPart1.ts")) return "enemy-records-1";
            if (id.endsWith("/src/data/enemyRecordsPart2.ts")) return "enemy-records-2";
            if (id.endsWith("/src/data/enemyRecordsPart3.ts")) return "enemy-records-3";
            return undefined;
          },
        },
      },
    },
  };
});
