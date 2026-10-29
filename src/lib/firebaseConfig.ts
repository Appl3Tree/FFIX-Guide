const env = import.meta.env ?? {};

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
  ...(env.VITE_FIREBASE_STORAGE_BUCKET ? { storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET } : {}),
  ...(env.VITE_FIREBASE_MESSAGING_SENDER_ID ? { messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID } : {}),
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
}) {
  const required = [
    [requiredFirebaseConfigKeys[0], values.apiKey],
    [requiredFirebaseConfigKeys[1], values.authDomain],
    [requiredFirebaseConfigKeys[2], values.projectId],
    [requiredFirebaseConfigKeys[3], values.appId],
  ] as const;
  const missing = required.filter(([, value]) => !value).map(([key]) => key);
  const anyPresent = Object.values(values).some(Boolean);
  const enabled = missing.length === 0;
  return { missing, anyPresent, enabled, incomplete: !enabled && anyPresent };
}

const configState = evaluateFirebaseConfig({ ...firebaseConfig, measurementId: env.VITE_FIREBASE_MEASUREMENT_ID });
export const missingFirebaseConfigKeys = configState.missing;
export const anyFirebaseConfigPresent = configState.anyPresent;
export const firebaseEnabled = configState.enabled;
export const firebaseConfigIncomplete = configState.incomplete;
export const firebaseEmulatorsEnabled = Boolean(firebaseEnabled
  && env.MODE === "emulator"
  && env.VITE_USE_FIREBASE_EMULATORS === "true");
