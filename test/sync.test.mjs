import assert from "node:assert/strict";
import test from "node:test";
import { createDefaultLibrary, setMark } from "../src/domain/progress.ts";
import { progressConflictKey, reconcileLibraries, resolveProgressConflicts } from "../src/domain/sync.ts";

function withMarks(marks) {
  const library = createDefaultLibrary(1);
  return {
    ...library,
    profiles: [{ ...library.profiles[0], marks }],
  };
}

test("three-way reconciliation keeps independent objective edits from both devices", () => {
  const base = withMarks({});
  const local = withMarks({
    "story.alexandria": { complete: true, updatedAt: 2, deviceId: "phone", revision: 1 },
  });
  const cloud = withMarks({
    "sidequest.chocographs": { complete: true, updatedAt: 3, deviceId: "laptop", revision: 1 },
  });
  local.profiles[0].updatedAt = 2;
  cloud.profiles[0].updatedAt = 3;

  const result = reconcileLibraries(base, local, cloud);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.library.profiles[0].marks["story.alexandria"].complete, true);
  assert.equal(result.library.profiles[0].marks["sidequest.chocographs"].complete, true);
  assert.equal(result.library.deviceId, local.deviceId);
});

test("a concurrent check and uncheck is an explicit atomic conflict", () => {
  const base = withMarks({
    "sidequest.mognet": { complete: true, updatedAt: 1, deviceId: "old", revision: 1 },
  });
  const local = withMarks({
    "sidequest.mognet": { complete: false, updatedAt: 2, deviceId: "phone", revision: 2 },
  });
  const cloud = withMarks({
    "sidequest.mognet": { complete: true, updatedAt: 3, deviceId: "laptop", revision: 2 },
  });

  const result = reconcileLibraries(base, local, cloud);
  assert.equal(result.conflicts.length, 1);
  assert.deepEqual(result.conflicts[0].path, ["profiles", "profile.default", "marks", "sidequest.mognet"]);
  assert.equal(result.conflicts[0].local.value.complete, false);
  assert.equal(result.conflicts[0].cloud.value.complete, true);
  assert.equal(result.library.profiles[0].marks["sidequest.mognet"].complete, false);

  const key = progressConflictKey(result.conflicts[0].path);
  assert.throws(() => resolveProgressConflicts(result.library, result.conflicts, {}), /Resolve every progress conflict/);
  const resolved = resolveProgressConflicts(result.library, result.conflicts, { [key]: "cloud" });
  assert.equal(resolved.profiles[0].marks["sidequest.mognet"].complete, true);
});

test("a profile removal conflicts with a concurrent edit", () => {
  const initial = createDefaultLibrary(1);
  const secondProfile = { ...initial.profiles[0], id: "profile.second", name: "Second playthrough" };
  const base = { ...initial, profiles: [...initial.profiles, secondProfile] };
  const local = { ...base, selectedProfileId: secondProfile.id, profiles: [secondProfile] };
  const cloud = {
    ...base,
    profiles: [{ ...base.profiles[0], name: "Renamed on laptop" }, secondProfile],
  };

  const result = reconcileLibraries(base, local, cloud);
  assert.equal(result.conflicts.length, 1);
  assert.deepEqual(result.conflicts[0].path, ["profiles", "profile.default"]);
  assert.equal(result.library.profiles.length, 1);
  assert.equal(result.library.profiles[0].id, secondProfile.id);
});

test("same-value concurrent edits do not conflict", () => {
  const base = createDefaultLibrary(1);
  const local = {
    ...base,
    profiles: [setMark(base.profiles[0], "story.alexandria", true, "phone", 2)],
  };
  const cloud = {
    ...base,
    profiles: [setMark(base.profiles[0], "story.alexandria", true, "laptop", 3)],
  };

  const result = reconcileLibraries(base, local, cloud);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.library.profiles[0].marks["story.alexandria"].complete, true);
});

test("independent profile settings and checkpoint edits merge by stable field", () => {
  const base = createDefaultLibrary(1);
  const local = {
    ...base,
    profiles: [{ ...base.profiles[0], goal: "achievements", customCategories: ["story", "collection"] }],
  };
  const cloud = {
    ...base,
    profiles: [{ ...base.profiles[0], routeCheckpointTimes: { "alexandria-steeple": 505 } }],
  };

  const result = reconcileLibraries(base, local, cloud);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.library.profiles[0].goal, "achievements");
  assert.deepEqual(result.library.profiles[0].customCategories, ["story", "collection"]);
  assert.deepEqual(result.library.profiles[0].routeCheckpointTimes, { "alexandria-steeple": 505 });
});

test("concurrent custom category changes require explicit conflict resolution", () => {
  const base = createDefaultLibrary(1);
  const local = {
    ...base,
    profiles: [{ ...base.profiles[0], goal: "custom", customCategories: ["story", "collection"] }],
  };
  const cloud = {
    ...base,
    profiles: [{ ...base.profiles[0], goal: "custom", customCategories: ["story", "side-content"] }],
  };

  const preview = reconcileLibraries(base, local, cloud);
  assert.deepEqual(preview.conflicts.map((conflict) => conflict.path), [
    ["profiles", base.profiles[0].id, "customCategories"],
  ]);
  const resolved = resolveProgressConflicts(preview.library, preview.conflicts, {
    [progressConflictKey(preview.conflicts[0].path)]: "cloud",
  });
  assert.deepEqual(resolved.profiles[0].customCategories, ["story", "side-content"]);
});

test("first-link merge does not ask about profile creation or summary timestamps", () => {
  const local = createDefaultLibrary(1);
  const cloud = {
    ...createDefaultLibrary(2),
    profiles: [{ ...createDefaultLibrary(2).profiles[0], updatedAt: 5 }],
  };
  const base = { ...local, profiles: [] };

  const result = reconcileLibraries(base, local, cloud);
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.library.profiles[0].createdAt, 1);
  assert.equal(result.library.profiles[0].updatedAt, 5);
});
