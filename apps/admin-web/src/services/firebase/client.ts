import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { adminEnv } from '@/config/env';

let app: FirebaseApp | undefined;

export function getAdminFirebaseApp(): FirebaseApp {
  if (!app) {
    app = getApps().length > 0 ? getApp() : initializeApp(adminEnv.firebase);
  }
  return app;
}

export function getAdminAuth(): Auth {
  return getAuth(getAdminFirebaseApp());
}

export function getAdminDb(): Firestore {
  return getFirestore(getAdminFirebaseApp());
}
