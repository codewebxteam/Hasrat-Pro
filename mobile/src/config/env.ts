export const mobileEnv = {
  firebase: {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
  },
  imagekit: {
    publicKey: process.env.EXPO_PUBLIC_IMAGEKIT_PUBLIC_KEY ?? '',
    urlEndpoint: process.env.EXPO_PUBLIC_IMAGEKIT_URL_ENDPOINT ?? '',
    authEndpoint: process.env.EXPO_PUBLIC_IMAGEKIT_AUTH_ENDPOINT ?? '/api/imagekit-auth',
  },
  useEmulators: process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATORS === 'true',
} as const;
