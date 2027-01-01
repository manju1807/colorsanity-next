// app/sitemap.ts

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/config';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ['', '/color-palettes', '/collections', '/tints', '/patterns'].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  return [...routes];
}
