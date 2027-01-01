import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/config';
import { mainNavigation } from '@/constants/navigation';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...mainNavigation.map(({ link }) => link)].map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));
}
