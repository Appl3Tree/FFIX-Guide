import { randomBytes } from "node:crypto";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const SAFE_AUTH_HOST_PATTERN =
  /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,63}$/i;
const GUIDE_SLUG_PATTERN = /^[a-z0-9-]{1,32}$/;

function isPlaceholder(value: string | undefined): boolean {
  const trimmed = value?.trim().toLowerCase() ?? "";
  return !trimmed || trimmed.includes("replace-me");
}

function getSafeAuthHost(domain: string | undefined): string | null {
  const host = domain?.trim().toLowerCase() ?? "";
  if (host.length > 253 || isPlaceholder(host) || !SAFE_AUTH_HOST_PATTERN.test(host)) return null;
  try {
    const origin = `https://${host}`;
    const parsed = new URL(origin);
    return parsed.hostname === host && parsed.origin === origin ? host : null;
  } catch {
    return null;
  }
}

function cspHtmlPlugin(isDev: boolean, isEmulator: boolean, authOrigin: string | null, nonce?: string): Plugin {
  const scriptSrc = [
    "'self'",
    ...(isDev ? ["'unsafe-inline'"] : []),
    ...(authOrigin ? ["https://apis.google.com"] : []),
  ].join(" ");
  const styleSrc = [
    "'self'",
    ...(isDev ? ["'unsafe-inline'"] : []),
    ...(nonce ? [`'nonce-${nonce}'`] : []),
  ].join(" ");
  const connectSrc = [
    "'self'",
    ...(isDev ? ["ws://localhost:*", "ws://127.0.0.1:*"] : []),
    ...(isEmulator ? ["http://127.0.0.1:8080", "http://127.0.0.1:9099"] : []),
    ...(authOrigin ? [
      "https://firestore.googleapis.com",
      "https://identitytoolkit.googleapis.com",
      "https://securetoken.googleapis.com",
      authOrigin,
    ] : []),
  ].join(" ");
  const frameSrc = authOrigin ? `'self' ${authOrigin} https://accounts.google.com${isEmulator ? " http://127.0.0.1:9099" : ""}` : "'none'";
  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    `style-src ${styleSrc}`,
    "font-src 'self'",
    "img-src 'self'",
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
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const isDev = command === "serve" && mode === "development";
  const safeAuthHost = getSafeAuthHost(env.VITE_FIREBASE_AUTH_DOMAIN);
  const guideSlug = (env.VITE_GUIDE_SLUG ?? "ff9").trim();
  const firebaseConfigured = Boolean(
    safeAuthHost &&
    !isPlaceholder(env.VITE_FIREBASE_API_KEY) &&
    !isPlaceholder(env.VITE_FIREBASE_PROJECT_ID) &&
    !isPlaceholder(env.VITE_FIREBASE_APP_ID) &&
    GUIDE_SLUG_PATTERN.test(guideSlug),
  );
  const authHost = firebaseConfigured ? safeAuthHost : null;
  const isEmulator = firebaseConfigured && mode === "emulator" && env.VITE_USE_FIREBASE_EMULATORS === "true";
  // Non-development dev servers still inject CSS through Vite's client.
  const nonce = command === "serve" && !isDev ? randomBytes(16).toString("base64") : undefined;

  return {
    plugins: [react(), cspHtmlPlugin(isDev, isEmulator, authHost ? `https://${authHost}` : null, nonce)],
    ...(nonce ? { html: { cspNonce: nonce }, server: { hmr: false } } : {}),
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
