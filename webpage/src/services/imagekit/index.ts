import { webpageEnv } from '@/config/env';

export interface ImageKitTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: 'auto' | 'webp' | 'jpg' | 'png';
  crop?: 'maintain_ratio' | 'force' | 'at_least' | 'at_max';
}

export const imagekitConfig = {
  publicKey: webpageEnv.imagekit.publicKey,
  urlEndpoint: webpageEnv.imagekit.urlEndpoint,
  authEndpoint: webpageEnv.imagekit.authEndpoint,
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

/**
 * Resolves a local asset or ImageKit path through ImageKit CDN transformations
 * when `VITE_IMAGEKIT_URL_ENDPOINT` is configured, falling back to local `/images/...`.
 */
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
