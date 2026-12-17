const env = import.meta.env ?? {};

export const GUIDE_SLUG_PATTERN = /^[a-z0-9-]+$/;
export const GUIDE_SLUG = (env.VITE_GUIDE_SLUG ?? "ff9").trim();

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY?.trim(),
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN?.trim(),
  projectId: env.VITE_FIREBASE_PROJECT_ID?.trim(),
  appId: env.VITE_FIREBASE_APP_ID?.trim(),
  ...(env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ? { storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET.trim() } : {}),
  ...(env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ? { messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID.trim() } : {}),
  ...(env.VITE_FIREBASE_MEASUREMENT_ID?.trim() ? { measurementId: env.VITE_FIREBASE_MEASUREMENT_ID.trim() } : {}),
};

export const requiredFirebaseConfigKeys = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_APP_ID",
] as const;

export function evaluateFirebaseConfig(values: {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  appId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  measurementId?: string;
  guideSlug?: string;
}) {
  const required = [
    [requiredFirebaseConfigKeys[0], values.apiKey],
    [requiredFirebaseConfigKeys[1], values.authDomain],
    [requiredFirebaseConfigKeys[2], values.projectId],
    [requiredFirebaseConfigKeys[3], values.appId],
  ] as const;
  const missing = required.filter(([, value]) => !value).map(([key]) => key);
  const slug = values.guideSlug ?? "ff9";
  const slugValid = GUIDE_SLUG_PATTERN.test(slug);
  const anyPresent = Boolean(
    values.apiKey
    || values.authDomain
    || values.projectId
    || values.appId
    || values.storageBucket
    || values.messagingSenderId
    || values.measurementId,
  );
  const enabled = missing.length === 0 && slugValid;
  return { missing, anyPresent, enabled, incomplete: !enabled && anyPresent };
}

const configState = evaluateFirebaseConfig({
  ...firebaseConfig,
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID?.trim(),
  guideSlug: GUIDE_SLUG,
});
export const missingFirebaseConfigKeys = configState.missing;
export const anyFirebaseConfigPresent = configState.anyPresent;
export const firebaseEnabled = configState.enabled;
export const firebaseConfigIncomplete = configState.incomplete;
export const firebaseEmulatorsEnabled = Boolean(firebaseEnabled
  && env.MODE === "emulator"
  && env.VITE_USE_FIREBASE_EMULATORS === "true");
