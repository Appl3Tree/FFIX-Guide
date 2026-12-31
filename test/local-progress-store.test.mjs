import assert from "node:assert/strict";
import test from "node:test";
import { createDefaultLibrary, setMark, STORAGE_KEY } from "../src/domain/progress.ts";
import { COMPANION_STORAGE_KEY } from "../src/lib/companionStore.ts";
import {
  createLocalProgressStore,
  decideInitialSyncAction,
  GUEST_STORAGE_KEY,
  hasProgress,
  LOCAL_OWNER_KEY,
  PENDING_STORAGE_PREFIX,
  rebaseAcknowledgedProgress,
  sameProgress,
  SYNC_STORAGE_PREFIX,
} from "../src/lib/localProgressStore.ts";

function createMemoryStorage(initial = {}) {
  const entries = new Map(Object.entries(initial));
  let failSet = () => false;
  return {
    entries,
    setFailSet(predicate) {
      failSet = predicate;
    },
    getItem(key) {
      return entries.has(key) ? entries.get(key) : null;
    },
    setItem(key, value) {
      if (failSet(key, value)) {
        const error = new Error("Storage quota exceeded.");
        error.name = "QuotaExceededError";
        throw error;
      }
      entries.set(key, String(value));
    },
    removeItem(key) {
      entries.delete(key);
    },
  };
}

function libraryWithMarks(marks, deviceId = "device-a", now = 100) {
  const base = createDefaultLibrary(now);
  let profile = base.profiles[0];
  for (const [id, complete] of Object.entries(marks)) {
    profile = setMark(profile, id, complete, deviceId, now + 1);
  }
  return { ...base, deviceId, profiles: [profile] };
}

test("signed-out guest retains legacy and active guest progress across reloads and unlinked sign-out", () => {
  const legacyGuest = libraryWithMarks({ "story.alexandria": true }, "guest-device", 10);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(legacyGuest),
  });
  const store = createLocalProgressStore(() => storage);

  const initial = store.open(null, true);
  assert.equal(initial.handoff, "unchanged");
  assert.equal(initial.save.uid, null);
  assert.equal(sameProgress(initial.save.library, legacyGuest), true);
  assert.equal(store.canPublishTelemetry(initial.save), true);

  // Guest signs in as Alice but never links/claims the save, then signs back out.
  const signedInUnlinked = store.open("alice", true, null);
  assert.equal(signedInUnlinked.save.uid, null);
  assert.equal(sameProgress(signedInUnlinked.save.library, legacyGuest), true);

  const signedOutAgain = store.open(null, true, null);
  assert.equal(signedOutAgain.handoff, "unchanged");
  assert.equal(sameProgress(signedOutAgain.save.library, legacyGuest), true);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), null);
});

test("same-UID offline reload restores prior writes while unverified mode protects foreign saves", () => {
  const aliceSave = libraryWithMarks({ "story.evil-forest": true }, "alice-device", 20);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(aliceSave),
    [LOCAL_OWNER_KEY]: "alice",
  });
  const store = createLocalProgressStore(() => storage);

  // Before auth verification (or on incomplete config), foreign data is neither exposed nor overwritten.
  const gated = store.open(null, false);
  assert.equal(gated.handoff, "protected");
  assert.equal(hasProgress(gated.save.library), false);
  assert.equal(store.canPublishTelemetry(gated.save), false);
  assert.ok(store.notice(gated.save).includes("another account"));
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "alice");

  // Same-UID observer callback (works offline via browserLocalPersistence) restores Alice's save intact.
  const offlineAlice = store.open("alice", true, null);
  assert.equal(offlineAlice.handoff, "unchanged");
  assert.equal(offlineAlice.save.uid, "alice");
  assert.equal(sameProgress(offlineAlice.save.library, aliceSave), true);
  assert.equal(store.canPublishTelemetry(offlineAlice.save), true);

  // Offline edits persist directly under Alice's ownership.
  const updated = libraryWithMarks({ "story.evil-forest": true, "story.ice-cavern": true }, "alice-device", 20);
  assert.equal(store.write({ uid: "alice", library: updated }), true);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "alice");
  const reloaded = store.open("alice", true, null);
  assert.equal(reloaded.save.library.profiles[0].marks["story.ice-cavern"]?.complete, true);
});

test("quarantine failure on storage quota preserves Alice's private save and prevents Bob or guest from seeing or overwriting it", () => {
  const aliceBase = libraryWithMarks({ "story.alexandria": true }, "alice-device", 30);
  const aliceUnsynced = libraryWithMarks({ "story.alexandria": true, "sidequest.mognet": true }, "alice-device", 30);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(aliceUnsynced),
    [LOCAL_OWNER_KEY]: "alice",
    [COMPANION_STORAGE_KEY]: JSON.stringify({ playstyle: "100%", focusMode: false, currentLabel: "Alexandria", nextCutoff: null, updatedAt: 31 }),
    [`${SYNC_STORAGE_PREFIX}alice`]: JSON.stringify({ uid: "alice", revision: 2, base: aliceBase }),
  });
  // Simulate full browser storage when attempting to park Alice's save.
  storage.setFailSet(() => true);
  const store = createLocalProgressStore(() => storage);

  // Account switch to Bob under quota failure: Alice's save is protected, Bob gets a clean empty save.
  const bobOpen = store.open("bob", true, "alice");
  assert.equal(bobOpen.handoff, "protected");
  assert.equal(bobOpen.save.uid, null);
  assert.equal(hasProgress(bobOpen.save.library), false);
  assert.equal(bobOpen.save.library.profiles[0].marks["sidequest.mognet"], undefined);
  assert.equal(store.canPublishTelemetry(bobOpen.save), false);
  assert.equal(storage.getItem(COMPANION_STORAGE_KEY), null);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "alice");
  assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(aliceUnsynced));

  // Bob adopting his cloud progress falls back to memory and NEVER overwrites Alice's STORAGE_KEY or owner marker.
  const bobCloud = libraryWithMarks({ "story.lindblum": true }, "bob-device", 40);
  const bobPersisted = store.write({ uid: "bob", library: bobCloud }, { claimGuest: true });
  assert.equal(bobPersisted, false);
  store.saveBase("bob", { revision: 5, base: bobCloud }, bobPersisted);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "alice");
  assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(aliceUnsynced));
  assert.equal(storage.getItem(`${SYNC_STORAGE_PREFIX}bob`), null);
  assert.equal(store.readBase("bob")?.revision, 5);
  assert.match(store.notice({ uid: "bob", library: bobCloud }), /save a backup file before closing/i);

  // Guest session under quota failure also gets a clean empty library without seeing or overwriting Alice.
  const guestOpen = store.open(null, true, "bob");
  assert.equal(guestOpen.handoff, "protected");
  assert.equal(hasProgress(guestOpen.save.library), false);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "alice");
  assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(aliceUnsynced));

  // When Alice signs back in, Alice recovers her full unsynced save and baseline intact.
  const aliceReturn = store.open("alice", true, null);
  assert.equal(aliceReturn.save.uid, "alice");
  assert.equal(sameProgress(aliceReturn.save.library, aliceUnsynced), true);
  assert.equal(store.readBase("alice")?.revision, 2);
});

test("in-memory unsynced edits during quota failure survive same-tab switch and keep sync baseline intact", () => {
  const aliceSynced = libraryWithMarks({ "story.alexandria": true }, "alice-device", 50);
  const aliceMemEdit = libraryWithMarks({ "story.alexandria": true, "sidequest.chocographs": true }, "alice-device", 50);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(aliceSynced),
    [LOCAL_OWNER_KEY]: "alice",
    [`${SYNC_STORAGE_PREFIX}alice`]: JSON.stringify({ uid: "alice", revision: 3, base: aliceSynced }),
  });
  const store = createLocalProgressStore(() => storage);

  storage.setFailSet(() => true);
  assert.equal(store.write({ uid: "alice", library: aliceMemEdit }), false);
  assert.equal(store.hasUnsavedMemory("alice"), true);

  // External sign-out while quota is still full: baseline must NOT be deleted and guest must NOT see Alice's edits.
  const guest = store.open(null, true, "alice");
  assert.equal(guest.handoff, "protected");
  assert.equal(hasProgress(guest.save.library), false);
  assert.ok(store.readBase("alice"), "sync baseline must be retained for unsynced in-memory edits");

  // Same-tab re-login as Alice restores the in-memory edit that could not fit on disk.
  const aliceBack = store.open("alice", true, null);
  assert.equal(aliceBack.save.uid, "alice");
  assert.equal(aliceBack.save.library.profiles[0].marks["sidequest.chocographs"]?.complete, true);
});

test("returning account preserves un-adopted guest save in :guest, while explicit adoption resets cleanly on sign-out", () => {
  const aliceBase = libraryWithMarks({ "story.alexandria": true }, "alice-device", 60);
  const aliceUnsynced = libraryWithMarks({ "story.alexandria": true, "sidequest.mognet": true }, "alice-device", 60);
  const guestSave = libraryWithMarks({ "story.dali": true }, "guest-device", 65);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(guestSave),
    [`${PENDING_STORAGE_PREFIX}alice`]: JSON.stringify(aliceUnsynced),
    [`${SYNC_STORAGE_PREFIX}alice`]: JSON.stringify({ uid: "alice", revision: 1, base: aliceBase }),
  });
  const store = createLocalProgressStore(() => storage);

  // Alice returns while guest has un-adopted progress; Alice loads her own pending copy.
  const aliceOpen = store.open("alice", true, null);
  assert.equal(aliceOpen.save.uid, "alice");
  assert.equal(sameProgress(aliceOpen.save.library, aliceUnsynced), true);
  assert.equal(store.canPublishTelemetry(aliceOpen.save), false);

  // Alice persists her synced save with claimGuest=false -> guest's un-adopted save is preserved in :guest.
  assert.equal(store.write({ uid: "alice", library: aliceUnsynced }, { claimGuest: false }), true);
  store.saveBase("alice", { revision: 2, base: aliceUnsynced }, true);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "alice");
  assert.equal(storage.getItem(`${PENDING_STORAGE_PREFIX}alice`), null);
  assert.equal(storage.getItem(GUEST_STORAGE_KEY), JSON.stringify(guestSave));

  // When Alice signs out cleanly, Guest gets their legitimate un-adopted save back.
  const afterSignOut = store.open(null, true, "alice");
  assert.equal(afterSignOut.handoff, "reset");
  assert.equal(sameProgress(afterSignOut.save.library, guestSave), true);

  // Now Bob signs in and explicitly adopts/replaces the guest save (claimGuest=true).
  const bobAdopted = libraryWithMarks({ "story.dali": true, "story.lindblum": true }, "bob-device", 70);
  assert.equal(store.write({ uid: "bob", library: bobAdopted }, { claimGuest: true }), true);
  store.saveBase("bob", { revision: 1, base: bobAdopted }, true);
  assert.equal(storage.getItem(GUEST_STORAGE_KEY), null);

  // When Bob explicitly signs out after cloud sync, browser resets to a clean guest default without resurrecting old data.
  const cleanGuest = store.open(null, true, "bob");
  assert.equal(cleanGuest.handoff, "reset");
  assert.equal(hasProgress(cleanGuest.save.library), false);
});

test("failed shared-slot claim rolls back fresh localOwnerUid so guest data is never mislabeled", () => {
  const guestSave = libraryWithMarks({ "story.alexandria": true }, "guest-device", 80);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(guestSave),
  });
  // Allow owner marker write, fail shared library and pending writes to simulate mid-write quota failure.
  storage.setFailSet((key) => key === STORAGE_KEY || key === `${PENDING_STORAGE_PREFIX}alice`);
  const store = createLocalProgressStore(() => storage);

  const aliceCloud = libraryWithMarks({ "story.treno": true }, "alice-device", 81);
  assert.equal(store.write({ uid: "alice", library: aliceCloud }, { claimGuest: true }), false);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), null);
  assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(guestSave));
});

test("off-slot synced account cleans up its scoped keys on sign-out without disturbing protected foreign slot", () => {
  const bobUnsynced = libraryWithMarks({ "story.alexandria": true }, "bob-device", 90);
  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(bobUnsynced),
    [LOCAL_OWNER_KEY]: "bob",
  });
  // Only block Bob's pending key so Bob remains protected, while Alice can write her own scoped key.
  storage.setFailSet((key) => key === `${PENDING_STORAGE_PREFIX}bob`);
  const store = createLocalProgressStore(() => storage);

  const aliceOpen = store.open("alice", true, null);
  assert.equal(aliceOpen.handoff, "protected");
  const aliceSynced = libraryWithMarks({ "story.clyra": true }, "alice-device", 91);
  assert.equal(store.write({ uid: "alice", library: aliceSynced }, { claimGuest: true }), true);
  store.saveBase("alice", { revision: 1, base: aliceSynced }, true);
  assert.ok(storage.getItem(`${PENDING_STORAGE_PREFIX}alice`));
  assert.ok(storage.getItem(`${SYNC_STORAGE_PREFIX}alice`));

  // Alice signs out after cloud confirmation -> Alice's scoped data is wiped while Bob stays protected.
  const signedOut = store.open(null, true, "alice");
  assert.equal(signedOut.handoff, "protected");
  assert.equal(storage.getItem(`${PENDING_STORAGE_PREFIX}alice`), null);
  assert.equal(storage.getItem(`${SYNC_STORAGE_PREFIX}alice`), null);
  assert.equal(storage.getItem(LOCAL_OWNER_KEY), "bob");
  assert.equal(storage.getItem(STORAGE_KEY), JSON.stringify(bobUnsynced));
});

test("rebaseAcknowledgedProgress preserves concurrent local edits made during awaited cloud writes", () => {
  const started = libraryWithMarks({ "story.alexandria": true }, "dev-1", 100);
  // Cloud merge added a cloud mark while local user concurrently added a new mark during the write.
  const acknowledged = libraryWithMarks({ "story.alexandria": true, "sidequest.mognet": true }, "dev-1", 100);
  const latestWithNewMark = libraryWithMarks({ "story.alexandria": true, "sidequest.chocographs": true }, "dev-1", 100);

  const rebased = rebaseAcknowledgedProgress(started, latestWithNewMark, acknowledged);
  assert.equal(rebased.profiles[0].marks["story.alexandria"]?.complete, true);
  assert.equal(rebased.profiles[0].marks["sidequest.mognet"]?.complete, true);
  assert.equal(rebased.profiles[0].marks["sidequest.chocographs"]?.complete, true);

  // Overlapping concurrent edit after conflict choice: latest local edit wins while keeping other cloud marks.
  const startedConflict = libraryWithMarks({ "story.alexandria": false }, "dev-1", 110);
  const acknowledgedConflict = {
    ...libraryWithMarks({ "story.alexandria": true, "sidequest.mognet": true }, "dev-1", 110),
    profiles: [{ ...libraryWithMarks({ "story.alexandria": true, "sidequest.mognet": true }, "dev-1", 110).profiles[0], name: "Cloud Run" }],
  };
  const latestEditedName = {
    ...startedConflict,
    profiles: [{ ...startedConflict.profiles[0], name: "Edited During Write" }],
  };
  const rebasedOverlap = rebaseAcknowledgedProgress(startedConflict, latestEditedName, acknowledgedConflict);
  assert.equal(rebasedOverlap.profiles[0].name, "Edited During Write");
  assert.equal(rebasedOverlap.profiles[0].marks["story.alexandria"]?.complete, true);
  assert.equal(rebasedOverlap.profiles[0].marks["sidequest.mognet"]?.complete, true);
});

test("sameProgress ignores profile ordering and deviceId, and hasProgress detects custom categories", () => {
  const base = createDefaultLibrary(120);
  const second = { ...base.profiles[0], id: "profile.two", name: "Excalibur II" };
  const orderedA = { ...base, deviceId: "dev-a", profiles: [base.profiles[0], second] };
  const orderedB = { ...base, deviceId: "dev-b", profiles: [second, base.profiles[0]] };
  assert.equal(sameProgress(orderedA, orderedB), true);

  assert.equal(hasProgress(createDefaultLibrary(120)), false);
  const customCategoriesOnly = {
    ...base,
    profiles: [{ ...base.profiles[0], customCategories: ["story", "collection"] }],
  };
  assert.equal(hasProgress(customCategoriesOnly), true);
});

test("valid empty backup restored for signed-in account requires explicit review after reload or same-UID reauth", () => {
  const aliceCloud = libraryWithMarks({ "story.alexandria": true, "sidequest.mognet": true }, "alice-device", 200);
  const emptyBackup = createDefaultLibrary(210);
  assert.equal(hasProgress(emptyBackup), false);

  const storage = createMemoryStorage({
    [STORAGE_KEY]: JSON.stringify(aliceCloud),
    [LOCAL_OWNER_KEY]: "alice",
    [`${SYNC_STORAGE_PREFIX}alice`]: JSON.stringify({ uid: "alice", revision: 4, base: aliceCloud }),
  });

  // Restore valid empty backup while signed in as Alice: writes owned empty save and clears sync baseline.
  const storeBeforeReload = createLocalProgressStore(() => storage);
  assert.equal(storeBeforeReload.write({ uid: "alice", library: emptyBackup }), true);
  storeBeforeReload.saveBase("alice", null, true);
  assert.equal(storage.getItem(`${SYNC_STORAGE_PREFIX}alice`), null);

  // Simulate full page reload (backupChoicePending starts false) with same UID.
  const storeAfterReload = createLocalProgressStore(() => storage);
  const reloaded = storeAfterReload.open("alice", true, null);
  assert.equal(reloaded.save.uid, "alice");
  assert.equal(hasProgress(reloaded.save.library), false);
  assert.equal(storeAfterReload.readBase("alice"), null);
  assert.equal(
    decideInitialSyncAction({
      local: reloaded.save.library,
      remote: aliceCloud,
      ownedByTarget: reloaded.save.uid === "alice",
      backupChoicePending: false,
    }),
    "choice-required",
  );
  assert.equal(
    decideInitialSyncAction({
      local: reloaded.save.library,
      remote: null,
      ownedByTarget: reloaded.save.uid === "alice",
      backupChoicePending: false,
    }),
    "choice-required",
  );

  // Simulate external sign-out + same-UID reauth before resolving backup choice: empty backup is parked and still requires explicit review.
  const signedOut = storeAfterReload.open(null, true, "alice");
  assert.equal(signedOut.handoff, "parked");
  assert.ok(storage.getItem(`${PENDING_STORAGE_PREFIX}alice`));

  const reauthed = storeAfterReload.open("alice", true, null);
  assert.equal(reauthed.save.uid, "alice");
  assert.equal(sameProgress(reauthed.save.library, emptyBackup), true);
  assert.equal(
    decideInitialSyncAction({
      local: reauthed.save.library,
      remote: aliceCloud,
      ownedByTarget: reauthed.save.uid === "alice",
      backupChoicePending: false,
    }),
    "choice-required",
  );

  // Contrast: an unowned fresh guest browser still auto-adopts remote or creates initial cloud copy.
  assert.equal(
    decideInitialSyncAction({
      local: createDefaultLibrary(220),
      remote: aliceCloud,
      ownedByTarget: false,
      backupChoicePending: false,
    }),
    "adopt-remote",
  );
  assert.equal(
    decideInitialSyncAction({
      local: createDefaultLibrary(220),
      remote: null,
      ownedByTarget: false,
      backupChoicePending: false,
    }),
    "create-remote",
  );
});
