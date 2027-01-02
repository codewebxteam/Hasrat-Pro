import { adminEnv } from '@/config/env';

export interface ImageKitUploadAuthParams {
  token: string;
  expire: number;
  signature: string;
}

export interface ImageKitTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'auto' | 'webp' | 'jpg' | 'png';
  crop?: 'maintain_ratio' | 'force' | 'at_least' | 'at_max';
}

export const ADMIN_IMAGEKIT_FOLDERS = {
  BANNERS: 'marketplace/banners',
  CATEGORIES: 'marketplace/categories',
  PRODUCTS: 'marketplace/products/images',
  SELLERS: 'marketplace/sellers/logos',
  SERVICES: 'marketplace/services',
} as const;

export interface WebImageKitUploadInput {
  file: File | Blob | string;
  fileName: string;
  folder?: string;
  tags?: string[];
  useUniqueFileName?: boolean;
  authEndpoint?: string;
}

export interface ImageKitUploadResult {
  fileId: string;
  name: string;
  url: string;
  thumbnailUrl?: string;
  filePath: string;
  size: number;
  width?: number;
  height?: number;
}

const IMAGEKIT_UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';

/**
 * ImageKit configuration for Admin Web.
 * Uses only client-safe publicKey & urlEndpoint; upload signatures come from backend authEndpoint.
 */
export const imagekitConfig = {
  publicKey: adminEnv.imagekit.publicKey,
  urlEndpoint: adminEnv.imagekit.urlEndpoint,
  authEndpoint: adminEnv.imagekit.authEndpoint,
  folders: ADMIN_IMAGEKIT_FOLDERS,
} as const;

function buildTransformQuery(options?: ImageKitTransformOptions): string {
  if (!options) return '';
  const parts: string[] = [];
  if (options.width) parts.push(`w-${Math.round(options.width)}`);
  if (options.height) parts.push(`h-${Math.round(options.height)}`);
  if (options.quality) parts.push(`q-${Math.round(options.quality)}`);
  if (options.format) parts.push(`f-${options.format}`);
  if (options.crop) parts.push(`c-${options.crop}`);
  return parts.join(',');
}

export function getImageKitUrl(
  pathOrUrl: string,
  transform?: ImageKitTransformOptions,
): string {
  if (!pathOrUrl) return '';
  const tr = buildTransformQuery(transform);

  if (/^https?:\/\//i.test(pathOrUrl)) {
    if (!tr || !pathOrUrl.includes('ik.imagekit.io')) {
      return pathOrUrl;
    }
    const separator = pathOrUrl.includes('?') ? '&' : '?';
    return `${pathOrUrl}${separator}tr=${tr}`;
  }

  const endpoint = imagekitConfig.urlEndpoint.replace(/\/+$/, '');
  if (!endpoint) {
    return pathOrUrl;
  }

  const cleanPath = pathOrUrl.replace(/^\/+/, '');
  const baseUrl = `${endpoint}/${cleanPath}`;
  return tr ? `${baseUrl}?tr=${tr}` : baseUrl;
}

export async function fetchImageKitAuthParams(
  authEndpoint: string = imagekitConfig.authEndpoint,
): Promise<ImageKitUploadAuthParams> {
  if (!authEndpoint) {
    throw new Error('ImageKit authEndpoint is not configured.');
  }
  const response = await fetch(authEndpoint, { method: 'GET' });
  if (!response.ok) {
    throw new Error(`ImageKit auth request failed with status ${response.status}.`);
  }
  const data = (await response.json()) as Partial<ImageKitUploadAuthParams>;
  if (!data.token || !data.expire || !data.signature) {
    throw new Error('Invalid ImageKit authentication payload returned from server.');
  }
  return {
    token: data.token,
    expire: Number(data.expire),
    signature: data.signature,
  };
}

export async function uploadToImageKit(
  input: WebImageKitUploadInput,
): Promise<ImageKitUploadResult> {
  if (!imagekitConfig.publicKey) {
    throw new Error('VITE_IMAGEKIT_PUBLIC_KEY is missing.');
  }

  const auth = await fetchImageKitAuthParams(input.authEndpoint);
  const formData = new FormData();

  formData.append('file', input.file);
  formData.append('publicKey', imagekitConfig.publicKey);
  formData.append('fileName', input.fileName);
  formData.append('signature', auth.signature);
  formData.append('expire', String(auth.expire));
  formData.append('token', auth.token);
  formData.append('useUniqueFileName', String(input.useUniqueFileName ?? true));

  if (input.folder) {
    formData.append('folder', input.folder);
  }
  if (input.tags?.length) {
    formData.append('tags', input.tags.join(','));
  }

  const response = await fetch(IMAGEKIT_UPLOAD_URL, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ImageKit upload failed (${response.status}): ${errorText}`);
  }

  return (await response.json()) as ImageKitUploadResult;
}
