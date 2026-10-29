import assert from "node:assert/strict";
import process from "node:process";
import { readFile } from "node:fs/promises";
import { URL } from "node:url";
import test from "node:test";
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { createDefaultLibrary } from "../src/domain/progress.ts";

test("Firestore rules isolate each user's FFIX guide document and validate the sync envelope", async (suite) => {
  const rules = await readFile(new URL("../firestore.rules", import.meta.url), "utf8");
  const environment = await initializeTestEnvironment({
    projectId: `demo-ffix-guide-${process.pid}`,
    firestore: { rules },
  });
  suite.after(() => environment.cleanup());

  const ownerUid = "player-owner";
  const otherUid = "other-player";
  const ownerDb = environment.authenticatedContext(ownerUid).firestore();
  const otherDb = environment.authenticatedContext(otherUid).firestore();
  const anonymousDb = environment.unauthenticatedContext().firestore();
  const path = `users/${ownerUid}/guides/FFIX-Guide`;
  const ownerRef = doc(ownerDb, path);

  const library = createDefaultLibrary(100);
  assert.equal(library.schemaVersion, 4, "Firestore rules must allow the current local library schema");
  const envelope = (revision = 1, value = library) => ({
    syncSchemaVersion: 1,
    revision,
    updatedAt: serverTimestamp(),
    writerDeviceId: value.deviceId,
    library: value,
  });

  await suite.test("owner can create, read, and advance the revision", async () => {
    await assertSucceeds(setDoc(ownerRef, envelope()));
    const read = await assertSucceeds(getDoc(ownerRef));
    assert.equal(read.data()?.revision, 1);
    await assertSucceeds(setDoc(ownerRef, envelope(2)));
    assert.equal((await assertSucceeds(getDoc(ownerRef))).data()?.revision, 2);
  });

  await suite.test("unauthenticated and other users cannot read or write", async () => {
    await assertFails(getDoc(doc(anonymousDb, path)));
    await assertFails(setDoc(doc(anonymousDb, path), envelope(3)));
    await assertFails(getDoc(doc(otherDb, path)));
    await assertFails(setDoc(doc(otherDb, path), envelope(3)));
    await assertFails(getDoc(doc(ownerDb, `users/${ownerUid}/guides/another-guide`)));
  });

  await suite.test("rejects unknown envelope fields, incorrect revisions, and unsupported profile counts", async () => {
    await assertFails(setDoc(ownerRef, { ...envelope(3), extra: true }));
    await assertFails(setDoc(ownerRef, envelope(4)));
    const tooManyProfiles = {
      ...library,
      profiles: Array.from({ length: 101 }, (_, index) => ({ ...library.profiles[0], id: `profile-${index}` })),
    };
    await assertFails(setDoc(ownerRef, envelope(3, tooManyProfiles)));
  });

  await suite.test("rejects wrong writers, unsupported schemas, non-server timestamps, and other guide IDs", async () => {
    await assertFails(setDoc(ownerRef, { ...envelope(3), writerDeviceId: "different-device" }));
    await assertFails(setDoc(ownerRef, envelope(3, { ...library, schemaVersion: 99 })));
    await assertFails(setDoc(ownerRef, { ...envelope(3), updatedAt: new Date() }));
    await assertFails(setDoc(doc(ownerDb, `users/${ownerUid}/guides/another-guide`), envelope()));
  });
});
