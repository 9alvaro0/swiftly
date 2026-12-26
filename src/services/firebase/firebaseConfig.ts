// firebase/firebaseConfig.ts
// Note: NEXT_PUBLIC_* vars must be accessed as static literals for Next.js
// to inline them at compile time. Dynamic access (process.env[name]) does NOT work.

// Secrets may carry a trailing newline.
const clean = (value: string | undefined) => value?.trim() as string;

export const firebaseConfig = {
    apiKey: clean(process.env.NEXT_PUBLIC_FIREBASE_API_KEY),
    authDomain: clean(process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN),
    projectId: clean(process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID),
    storageBucket: clean(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET),
    messagingSenderId: clean(process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID),
    appId: clean(process.env.NEXT_PUBLIC_FIREBASE_APP_ID),
    measurementId: clean(process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID) || '',
};
