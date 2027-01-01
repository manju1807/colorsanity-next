// config.ts
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

// Inter is the interface font, so only it is preloaded. The rest load when picked in the theme panel.
// scripts/subset-fonts.mjs makes the files in public/fonts/web.
export const geistMono = localFont({
  src: '../../public/fonts/Geist_Mono/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
});

export const manrope = localFont({
  src: '../../public/fonts/web/manrope.woff2',
  variable: '--font-manrope',
  display: 'swap',
  preload: false,
});

export const inter = localFont({
  src: '../../public/fonts/web/inter.woff2',
  variable: '--font-inter',
  display: 'swap',
  // globals.css holds a closer stand-in, with a size for each weight.
  adjustFontFallback: false,
});

export const roboto = localFont({
  src: '../../public/fonts/web/roboto.woff2',
  variable: '--font-roboto',
  display: 'swap',
  preload: false,
});

export const openSans = localFont({
  src: '../../public/fonts/web/open-sans.woff2',
  variable: '--font-open-sans',
  display: 'swap',
  preload: false,
});

export const lato = localFont({
  src: [
    { path: '../../public/fonts/Lato/Lato-Regular.ttf', weight: '400' },
    { path: '../../public/fonts/Lato/Lato-Bold.ttf', weight: '700' },
  ],
  variable: '--font-lato',
  display: 'swap',
  preload: false,
});

export const montserrat = localFont({
  src: '../../public/fonts/web/montserrat.woff2',
  variable: '--font-montserrat',
  display: 'swap',
  preload: false,
});

export const poppins = localFont({
  src: [
    { path: '../../public/fonts/web/poppins-400.woff2', weight: '400' },
    { path: '../../public/fonts/web/poppins-500.woff2', weight: '500' },
    { path: '../../public/fonts/web/poppins-600.woff2', weight: '600' },
  ],
  variable: '--font-poppins',
  display: 'swap',
  preload: false,
});

// Centralized configuration for SEO, metadata, and manifest

// Viewport configuration
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
};

// Site configuration
export const siteConfig = {
  url: 'https://colorsanity-next.netlify.app',
  name: 'ColorSanity',
  title: 'ColorSanity: Effortless Theme & Design System Management',
  description:
    'ColorSanity helps designers and developers build and manage consistent design systems with ease. Create, customize, and share colors, fonts, and UI themes effortlessly.',
  shortDescription: 'Build, customize, and manage colors, fonts, and design systems effortlessly.',

  keywords:
    'color management, design system, theme builder, font management, UI customization, tailwind themes, design tools, web design, UI toolkit, style guide generator, typography manager, brand consistency, theme customization, scalable design system',

  author: 'Manjunath R',
  category: 'Design, Themes, UI, Tools',

  ogImage: '/opengraph-image.png',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },

  twitterHandle: '@ColorSanityApp',
} as const;

// Construct metadata object from siteConfig
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Your Global Effortless Theme & Design System Management Tool`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.shortDescription,
    images: [`${siteConfig.url}${siteConfig.ogImage}`],
  },
  icons: siteConfig.icons,
  alternates: {
    canonical: siteConfig.url,
  },
  authors: [{ name: siteConfig.author }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  applicationName: siteConfig.name,
  category: siteConfig.category,
};
