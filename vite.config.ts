import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/FFIX-Guide/",
  build: {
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
});
