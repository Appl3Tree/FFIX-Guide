import assert from "node:assert/strict";
import test from "node:test";
import { Timestamp } from "firebase/firestore";
import { createDefaultLibrary } from "../src/domain/progress.ts";
import { CLOUD_DOCUMENT_SOFT_LIMIT_BYTES, measureCloudProgressBytes, parseCloudProgress, validateProgressLibrary } from "../src/domain/cloudProgress.ts";
import { evaluateFirebaseConfig, requiredFirebaseConfigKeys } from "../src/lib/firebaseConfig.ts";
import { objectiveCategories } from "../src/data/guide.ts";

test("Firebase config stays local-only when absent or partial, validates the guide slug, and accepts the four required values", () => {
  assert.deepEqual(evaluateFirebaseConfig({}), {
    missing: [...requiredFirebaseConfigKeys],
    anyPresent: false,
    enabled: false,
    incomplete: false,
  });
  const partial = evaluateFirebaseConfig({ apiKey: "public-key" });
  assert.equal(partial.enabled, false);
  assert.equal(partial.incomplete, true);
  assert.equal(evaluateFirebaseConfig({ measurementId: "analytics-only" }).incomplete, true);
  const complete = evaluateFirebaseConfig({ apiKey: "key", authDomain: "ff-guides.firebaseapp.com", projectId: "project", appId: "app", guideSlug: "ff9" });
  assert.equal(complete.enabled, true);
  assert.equal(complete.incomplete, false);
  assert.deepEqual(complete.missing, []);
  const badSlug = evaluateFirebaseConfig({ apiKey: "key", authDomain: "ff-guides.firebaseapp.com", projectId: "project", appId: "app", guideSlug: "FFIX-Guide" });
  assert.equal(badSlug.enabled, false);
  assert.equal(badSlug.incomplete, true);
  const placeholder = evaluateFirebaseConfig({ apiKey: "replace-me", authDomain: "ff-guides.firebaseapp.com", projectId: "project", appId: "app", guideSlug: "ff9" });
  assert.equal(placeholder.enabled, false);
  assert.equal(placeholder.incomplete, true);
});

test("cloud library validation accepts the current profile schema", () => {
  const library = createDefaultLibrary(100);
  assert.deepEqual(validateProgressLibrary(library), library);
});

test("cloud library validation preserves custom categories and rejects malformed category scopes", () => {
  const library = createDefaultLibrary(100);
  const custom = {
    ...library,
    profiles: [{ ...library.profiles[0], goal: "custom", customCategories: ["story", "collection"] }],
  };
  assert.deepEqual(validateProgressLibrary(custom).profiles[0].customCategories, ["story", "collection"]);

  assert.throws(() => validateProgressLibrary({
    ...library,
    profiles: [{ ...library.profiles[0], customCategories: ["unknown-category"] }],
  }), /invalid values/);
  assert.throws(() => validateProgressLibrary({
    ...library,
    profiles: [{ ...library.profiles[0], customCategories: ["story", "story"] }],
  }), /invalid values/);

  const legacy = {
    ...library,
    schemaVersion: 3,
    profiles: [{ ...library.profiles[0], customCategories: undefined }],
  };
  assert.deepEqual(validateProgressLibrary(legacy).profiles[0].customCategories, [...objectiveCategories]);
});

test("cloud library validation keeps supported legacy defaults but rejects future schemas", () => {
  const library = createDefaultLibrary(100);
  const legacy = {
    ...library,
    schemaVersion: 1,
    profiles: [{ ...library.profiles[0], routeCheckpointTimes: undefined, acknowledgedWarnings: undefined }],
  };
  assert.deepEqual(validateProgressLibrary(legacy).profiles[0].routeCheckpointTimes, {});
  assert.throws(() => validateProgressLibrary({ ...library, schemaVersion: 99 }), /unsupported library schema/);
});

test("cloud library validation rejects unknown and malformed progress fields", () => {
  const library = createDefaultLibrary(100);
  assert.throws(() => validateProgressLibrary({ ...library, admin: true }), /invalid library envelope/);
  assert.throws(() => validateProgressLibrary({
    ...library,
    profiles: [{ ...library.profiles[0], goal: "unknown-goal" }],
  }), /invalid values/);
  assert.throws(() => validateProgressLibrary({
    ...library,
    profiles: [{ ...library.profiles[0], marks: { objective: { complete: "yes", updatedAt: 1, deviceId: "device" } } }],
  }), /invalid mark/);
});

test("cloud envelope requires an exact schema, positive revision, and server timestamp", () => {
  const library = createDefaultLibrary(100);
  const envelope = {
    syncSchemaVersion: 1,
    revision: 1,
    updatedAt: Timestamp.fromMillis(100),
    writerDeviceId: library.deviceId,
    library,
  };
  assert.equal(parseCloudProgress(envelope).revision, 1);
  assert.throws(() => parseCloudProgress({ ...envelope, revision: 0 }), /unsupported version or value/);
  assert.throws(() => parseCloudProgress({ ...envelope, updatedAt: new Date(100) }), /unsupported version or value/);
  assert.throws(() => parseCloudProgress({ ...envelope, unexpected: true }), /malformed/);
  assert.throws(() => parseCloudProgress({ ...envelope, writerDeviceId: "other-device" }), /does not match/);
});

test("cloud payload sizing uses the documented soft limit", () => {
  const library = createDefaultLibrary(100);
  const tooLarge = {
    ...library,
    profiles: [{
      ...library.profiles[0],
      marks: Object.fromEntries(Array.from({ length: 6_000 }, (_, index) => [
        `objective.${index}`,
        { complete: true, updatedAt: 100, deviceId: library.deviceId, revision: 1 },
      ])),
    }],
  };
  assert.ok(measureCloudProgressBytes(tooLarge) > CLOUD_DOCUMENT_SOFT_LIMIT_BYTES);
});
