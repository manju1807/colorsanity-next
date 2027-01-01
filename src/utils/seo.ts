import type { Metadata } from 'next';
import { siteConfig } from '@/config/config';
import { socialLinks } from '@/constants/footer';

interface PageSeo {
  path: string;
  title: string;
  description: string;
}

const SOCIAL_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'ColorSanity: color palettes, gradients and tints for your CSS',
};

/** Search and social tags. Next.js replaces a whole openGraph block, so each page sets all of it. */
export const pageMetadata = ({ path, title, description }: PageSeo): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    url: path,
    title,
    description,
    images: [SOCIAL_IMAGE],
  },
  twitter: { card: 'summary_large_image', title, description, images: [SOCIAL_IMAGE] },
});

/** Tells search engines the site's name, and that it is a free web app. */
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: siteConfig.name, url: `${siteConfig.url}/` },
    {
      '@type': 'WebApplication',
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      description: siteConfig.description,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      author: {
        '@type': 'Person',
        name: siteConfig.author,
        sameAs: socialLinks.map(({ link }) => link),
      },
    },
  ],
};
