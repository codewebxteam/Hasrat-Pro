import { IMAGEKIT_FOLDERS } from '@marketplace/shared';
import { mobileEnv } from '@/config/env';

export interface ImageKitUploadAuthParams {
  token: string;
  expire: number;
  signature: string;
}

/**
 * ImageKit client configuration.
 * Private keys must NEVER be stored in the mobile app;
 * upload signatures are requested from Firebase Cloud Functions.
 */
export const imagekitConfig = {
  publicKey: mobileEnv.imagekit.publicKey,
  urlEndpoint: mobileEnv.imagekit.urlEndpoint,
  folders: IMAGEKIT_FOLDERS,
} as const;
