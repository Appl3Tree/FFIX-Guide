# Firebase authentication and progress sync contract

Status: B10 implementation contract, authored 2026-10-28 and updated 2026-10-29. The client, security rules, emulator suite, basic browser sync, same-browser offline/reconnect recovery, and same-account two-origin conflict flow pass locally. The Rules explicitly allow the current progress schema 4. Checklist task 3 is ready for owner Firebase project setup; tasks 4–6 depend on it. Production authentication and physical multi-device behavior require owner configuration and verification.

## Product decisions

- Local progress remains the default and works without a Firebase project, network access, or sign-in. The existing `FFIX-Guide.progress` localStorage library remains the active working copy and the JSON backup remains available.
- Google is the first and only sign-in provider. Use Firebase Authentication's popup flow on desktop and redirect flow on mobile; handle redirect completion on page load. Firebase documents redirect as preferred on mobile. Do not request Google API scopes or use the Google OAuth token for anything beyond Firebase sign-in.
- Firebase configuration is optional at build time. With no complete configuration, show a clear local-only state and do not initialize Firebase. Auth, Firestore, and Analytics errors must never prevent local progress editing.
- Do not enable Firestore's persistent browser cache in the initial release. LocalStorage is the durable offline copy and outbox. Only send cloud writes while online; retain pending local changes and retry on `online`, sign-in, and a bounded retry timer. This avoids treating the SDK cache as the guide's recovery system or mixing cached cloud data across accounts.
- The first cloud connection for an account is an explicit user choice when both the browser and cloud contain different progress. Never silently overwrite either side or union only checked objectives.

## Configuration and Firebase services

Use these Vite variables from `.env.example`:

| Variable | Requirement | Use |
| --- | --- | --- |
| `VITE_FIREBASE_API_KEY` | Required | Firebase web app identity |
| `VITE_FIREBASE_AUTH_DOMAIN` | Required | Firebase Authentication |
| `VITE_FIREBASE_PROJECT_ID` | Required | Firebase project and Firestore |
| `VITE_FIREBASE_APP_ID` | Required | Firebase web app identity |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Optional for this Auth/Firestore-only client | Retain in the template for standard Firebase config compatibility |
| `VITE_FIREBASE_STORAGE_BUCKET` | Optional; Storage is not used | Retain in the template for standard Firebase config compatibility |
| `VITE_FIREBASE_MEASUREMENT_ID` | Optional; Analytics is not used | Must not gate Firebase initialization |

The required variables must all be non-empty before enabling Firebase. A partial config is a local-only configuration error, not a reason to crash. These web-app values are public client configuration; never place a service-account key, private OAuth secret, or Admin SDK credential in the browser bundle, repository, or `.env.local`. Restrict the API key by API and allowed domains in the Firebase/Google Cloud console.

Firebase initializes one app, one Auth instance, and one Firestore instance. Use Firebase Auth's persisted browser session, provide an explicit sign-out action, and subscribe to `onAuthStateChanged`. Use no Analytics or Storage SDK in this scope. The sign-in implementation must handle popup cancellation/blocking and redirect return without losing the intended local library.

For local integration checks, `.env.emulator` contains only fake `demo-ffix-guide` config. It is loaded by `npm run dev:emulator`; the client connects to `127.0.0.1:9099` and `127.0.0.1:8080` only in Vite's `emulator` mode with `VITE_USE_FIREBASE_EMULATORS=true`. Run `firebase emulators:start --only auth,firestore --project demo-ffix-guide` in one terminal, then `npm run dev:emulator` in another. `npm run test:rules` starts the Firestore Rules Emulator tests separately. The Firebase CLI used by this project requires JDK 21 or newer. Default development and production builds do not load `.env.emulator`.

## Firestore ownership and document

Use one document per Firebase user and guide:

```text
users/{uid}/guides/ff9
```

The initial document envelope is:

```ts
type CloudProgressV1 = {
  syncSchemaVersion: 1;
  guideSlug: "ff9";
  revision: number;             // starts at 1; incremented in a transaction
  updatedAt: Timestamp;         // server timestamp
  writerDeviceId: string;       // local library's stable device ID
  library: ProgressLibrary;     // validated local schema, currently version 4
};
```

This path matches the guide-scoped ownership pattern used across the shared Final Fantasy guides suite, fixing the FFIX guide slug to `ff9`. No collection query or composite index is needed. A transaction reads the current revision before writing; if the revision differs from the revision the client reviewed, it must fetch and re-run reconciliation instead of overwriting newer state.

Keep this single document only while its UTF-8 JSON representation is below 400 KiB. This provides headroom under Firestore's 1 MiB document limit. If the client exceeds the cap, retain local progress, show that this library is too large to sync, and do not truncate it. A future chunked schema requires a new sync schema version and migration plan.

`firestore.rules` must:

- deny all access by default;
- allow reads and writes only when `request.auth != null`, `request.auth.uid == userId`, and `guideSlug` is a valid lowercase slug (`ff9` for FFIX, requiring `data.guideSlug == 'ff9'` on FFIX writes);
- allow only the exact envelope keys and types for schema version 1;
- bound profile count and string fields that Rules can inspect; reject unknown top-level fields, unsupported schema versions, and invalid revisions;
- rely on the client's 400 KiB serialized-size cap plus Firestore's document limit; Rules cannot iterate arbitrary profile arrays or dynamic mark maps, so the app must validate every nested field before upload and after download;
- require a server timestamp and a valid initial revision or a one-step revision increment on update;
- contain no wildcard allow rule that grants other users or unauthenticated clients access.

The application validates every nested profile, mark, warning acknowledgement, category selection, route split, ID, and schema version both before upload and after download. Firestore Rules provide the account boundary and envelope checks; client validation is not a substitute for Rules. Malformed or future-version cloud data is preserved remotely, not overwritten, and reported as a sync issue until a migration exists.

## Schema migration

- Library schema version 4 adds the profile-level customCategories selection. Versions 1–3 normalize without that field to the full six-category default, preserving the existing scope if a player later selects Custom Completion. Version 4 preserves a validated subset, including an explicitly empty selection.
- Keep the local library migration in normalizeLibrary; schema versions 1–4 normalize into the current local shape. Support mastery reuses the existing progress-mark shape with reserved `support-mastery.*` IDs, so no library schema or Firestore Rules version changes are needed. Add explicit migrations if a future progress family changes the mark fields or profile shape.
- Treat `syncSchemaVersion` separately from `ProgressLibrary.schemaVersion`. The cloud v1 envelope carries the current local library shape and a revision. A future envelope change must add a migration from every supported previous sync version.
- Decode and validate a complete cloud envelope before replacing local state. A failed migration or invalid record leaves the local copy untouched and disables writes for that account until resolved.
- Treat customCategories as one profile setting during reconciliation. Concurrent edits to that selection are an explicit conflict; never union category lists implicitly.
- Merge checklist and support-mastery marks by their stable IDs and version metadata. A same-value concurrent learned mark is equivalent; a concurrent learned/unlearned disagreement requires explicit resolution.
- JSON export/import remains a supported backup and migration path. Cloud sync never removes the export/restore controls.
- Per-user sync metadata, including the last common acknowledged snapshot and cloud revision, is stored under a UID-scoped localStorage key. It is never uploaded as user content. No device may use another UID's baseline.

## Reconciliation and conflicts

Each UID-scoped local sync record stores the last common library snapshot (`base`) and cloud revision. Compare `base`, current local library (`local`), and latest server library (`cloud`) by stable profile ID and field/objective ID:

1. If only local changed a field relative to `base`, keep local.
2. If only cloud changed it, keep cloud.
3. If both changed to the same value, keep that value.
4. If both changed the same field to different values, stop automatic writes and require an explicit choice for that conflict.
5. A mark's user decision is `complete`. `complete: false` is a retained uncheck, not absence. If both devices changed the same mark to the same boolean, keep the cloud mark metadata; if they changed it to different booleans, surface one atomic mark conflict. Never merge a set of checked IDs by union.
6. Apply the same three-way rule to profile name, goal, route, platform, current area, playtime, checkpoint times, warning acknowledgements, and profile presence/removal. Concurrent profile deletion versus edit is a conflict.
7. A first-time sign-in without a same-UID base is not a three-way merge. If local and cloud differ, show explicit choices to use this browser, use cloud, or review a per-field merge. Do not infer ownership of a browser library from the currently signed-in account. An owned local save without a baseline (for example after restoring a backup, including a default/empty backup) always requires explicit review rather than auto-adopting cloud progress.
8. Before writing conflict choices or initial sync selections, compare against the latest local library and remote revision; if either changed after the review snapshot, reload/rebuild the comparison instead of blindly adopting stale marks. After a transactionally written full library is acknowledged, rebase any local edits made during the awaited write onto the acknowledged snapshot and only advance the durable saved base once the active local copy is durably persisted.

The conflict UI must show the affected profile/objective and the local/cloud values; it must not preselect a destructive choice. “Merge non-conflicting changes” is acceptable only if every same-field disagreement remains individually reviewable. Profile `updatedAt` is summary metadata and may take the maximum value when both devices changed different fields; `createdAt` may take the earliest timestamp when the same stable profile ID was created on both devices. A failed/offline transaction retains the local copy and unresolved queue; it never falls back to a blind `setDoc` overwrite.

## Offline and account-switch behavior

- `useCloudSync` owns `FFIX-Guide.progress` hydration and guarded persistence, keeping existing storage keys. When Firebase is enabled, local save access (`canUseLocalSave`) and shared companion telemetry (`canPublishTelemetry`) stay gated until Firebase Auth's `onAuthStateChanged` observer confirms the active UID (including offline reloads via `browserLocalPersistence`). The shared `ff-guides:sso` signal is a refresh hint only; Firebase Auth's observer remains authoritative.
- Every local edit is persisted immediately once `canUseLocalSave` is true, whether signed out or offline.
- When signed in, use the UID-specific base/revision to create a pending reconciliation. Do not enqueue a Firebase write while offline; recompute it against the latest server state after reconnect.
- On explicit sign-out, flush pending cloud sync when online; fail closed (keep the user signed in and prompt them to sync or export a backup) if an owned save has unconfirmed edits that could not be saved to the cloud. Once cloud sync is confirmed for a save owned by the signing-out UID, reset the browser library to a clean guest default and clear `ff-guides:companion:ff9`, `FFIX-Guide.sync.v1.<uid>`, `FFIX-Guide.pending.v1.<uid>`, and `FFIX-Guide.localOwnerUid` so one account's progress never leaks to another user. On external logout (another suite tab signing out) or account switch, quarantine any unconfirmed edits privately under `FFIX-Guide.pending.v1.<uid>` (restored automatically on next sign-in by that UID) and immediately expose a clean guest or target-account session. If quarantining fails (for example due to storage quota or a conflicting pending copy), keep the foreign owner's `FFIX-Guide.progress` and `FFIX-Guide.localOwnerUid` protected in place, suppress shared companion telemetry writes, and route the active session to its scoped fallback (`FFIX-Guide.pending.v1.<uid>`, `FFIX-Guide.progress:guest`, or memory) so foreign progress is neither lost nor offered to another account. Un-adopted guest saves are preserved (stashed to `FFIX-Guide.progress:guest` if a returning account claims the shared slot for its own private pending save), and a different UID never reuses another UID's base or uploads another account's library automatically.
- Authentication state, sync state, and sync errors are visible and accessible. Distinguish local-only, signed out, connecting, syncing, offline/pending, conflict, too large, and error states.
- If localStorage is unavailable or full, keep the app usable in memory, surface the storage issue, and retain export as the recovery route where possible.

## Required local verification before owner setup

1. Unit tests cover v1 envelope validation, local schema migrations, deterministic three-way reconciliation, explicit conflicts for true-vs-false mark edits, profile add/remove/edit races, same-value concurrent edits, account isolation, size rejection, and offline retry without loss.
2. Firebase Emulator Suite Rules tests allow the owner to read/write a valid FFIX document; reject unauthenticated access, a different UID, another guide slug, malformed envelopes, unknown fields, invalid revisions, and unsupported profile counts. Unit tests separately reject malformed nested profiles and cloud payloads above 400 KiB.
3. App tests cover no-config local mode, incomplete-config local mode, Google popup/redirect handling, initial local/cloud choice, browser reload, offline edit/reconnect, sign-out/account switch, and export/restore.
4. `npm run lint`, `npm test`, `npm run build`, and `git diff --check` pass. Emulator tests run against the checked-in `firestore.rules`, with no live account or production writes.

The Rules Emulator tests and browser smoke cover Google sign-in, first empty-account write, reload, sign-out, second-UID first-link choice, explicit cloud copy, and offline recovery. The same-account two-origin smoke also verified an explicit profile-name conflict choice and convergence after selecting Cloud. `npm test` passes 182/182; lint, typecheck/data audit (0 errors; 190 coverage warnings), production build, and `git diff --check` pass. This uses only the demo emulator and a synthetic account; it does not verify production authentication or a second physical device. Browser accessibility and responsive-layout scenarios remain open. The core local integration prerequisites for checklist task 3 are complete; tasks 4–6 stay blocked until their Firebase project and deployment dependencies are satisfied.

## References

- [Firebase JavaScript setup](https://firebase.google.com/docs/web/setup)
- [Firebase Google sign-in for web](https://firebase.google.com/docs/auth/web/google-signin)
- [Firestore offline access](https://firebase.google.com/docs/firestore/manage-data/enable-offline)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Testing Firestore Security Rules with the Emulator](https://firebase.google.com/docs/firestore/security/test-rules-emulator)
