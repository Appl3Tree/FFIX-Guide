import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const assetsDir = path.resolve("dist/assets");
const jsFiles = readdirSync(assetsDir).filter((file) => file.endsWith(".js")).sort();
const graph = new Map();

for (const file of jsFiles) {
  const source = readFileSync(path.join(assetsDir, file), "utf8");
  const staticImports = [...source.matchAll(/import(?:[^;]*?)from"\.\/([^"]+\.js)"/g)].map((match) => match[1]);
  graph.set(file, [...new Set(staticImports)]);
}

const visited = new Set();
const onStack = new Set();
const cycles = [];

function walk(node, trail) {
  visited.add(node);
  onStack.add(node);
  for (const next of graph.get(node) ?? []) {
    if (!visited.has(next)) {
      walk(next, [...trail, next]);
    } else if (onStack.has(next)) {
      cycles.push([...trail.slice(trail.indexOf(next)), next]);
    }
  }
  onStack.delete(node);
}

for (const file of jsFiles) {
  if (!visited.has(file)) walk(file, [file]);
}

if (cycles.length > 0) {
  console.error("Circular static ES module chunk dependencies detected in dist/assets:");
  for (const cycle of cycles) {
    console.error(`  - ${cycle.join(" -> ")}`);
  }
  process.exit(1);
}

console.log(`Bundle cycle check passed (${jsFiles.length} JS chunks, 0 static import cycles).`);
