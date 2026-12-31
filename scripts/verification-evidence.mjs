import { readFileSync } from "node:fs";

// The data audit and its evidence assertions work with the citations and notes in the docs.
// This module is never imported by the app or the reference-data generator.
const evidence = new Map();
const documentation = readFileSync(new URL("../docs/CONTENT_VERIFICATION.md", import.meta.url), "utf8");
const section = documentation.indexOf("\n## Unknown / Unverified Data\n");
if (section === -1) throw new Error("Missing Unknown / Unverified Data section.");
for (const line of documentation.slice(section).split("\n")) {
  const entry = /^- ((?:`[^`]+`(?:, )?)+) — (".*")\r?$/.exec(line);
  if (!entry) continue;
  const note = JSON.parse(entry[2]);
  for (const match of entry[1].matchAll(/`([^`]+)`/g)) {
    const key = match[1];
    if (key.startsWith("src/data/")) continue; // Notes from pre-expansion definitions, not data paths.
    const parts = key.split("/");
    let branch = evidence;
    for (const part of parts.slice(0, -1)) {
      if (!branch.has(part)) branch.set(part, new Map());
      branch = branch.get(part);
    }
    const field = parts.at(-1);
    if (branch.has(field)) throw new Error(`Duplicate verification entry: ${key}`);
    branch.set(field, note);
  }
}

const attached = new WeakMap();

/** Attach documented evidence to otherwise unchanged records for offline verification. */
export function withVerificationEvidence(name, records) {
  function attach(branch, value) {
    if (typeof branch === "string") return branch;
    if (!branch) return value;
    if (Array.isArray(value)) {
      return value.map((part, index) => {
        const id = part?.id ?? part?.areaId;
        return attach(branch.get(typeof id === "string" ? `@${id}` : String(index)), part);
      });
    }
    if (value && attached.has(value)) return attached.get(value);
    const copy = { ...value };
    for (const [field, child] of branch) copy[field] = attach(child, copy[field]);
    if (value) attached.set(value, copy);
    return copy;
  }
  return attach(evidence.get(name), records);
}
