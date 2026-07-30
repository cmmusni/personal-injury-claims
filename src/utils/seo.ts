import { SITE_NAME, SITE_URL } from './constants';

export interface SEOMeta {
  title: string;
  description: string;
  canonical?: string;
  noindex?: boolean;
  ogImage?: string;
  ogType?: 'website' | 'article';
}

export function buildTitle(pageTitle: string): string {
  return `${pageTitle} | ${SITE_NAME}`;
}

export function buildCanonical(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const withTrailingSlash = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
  return `${SITE_URL}${withTrailingSlash}`;
}

export function buildOgImageUrl(imagePath?: string): string {
  if (imagePath && imagePath.startsWith('http')) return imagePath;
  const path = imagePath || '/og-image.jpg';
  return `${SITE_URL}${path}`;
}

export const DEFAULT_OG_IMAGE = '/og-image.jpg';
