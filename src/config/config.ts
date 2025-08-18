// config.ts
import { Metadata, Viewport } from "next";
import localFont from "next/font/local";

// Load all fonts
export const manrope = localFont({
  src: '../../public/fonts/Manrope/Manrope-VariableFont_wght.ttf',
  variable: '--font-manrope',
  display: 'swap',
});

export const inter = localFont({
  src: '../../public/fonts/Inter/Inter-VariableFont_opsz,wght.ttf',
  variable: '--font-inter',
  display: 'swap',
});

export const roboto = localFont({
  src: '../../public/fonts/Roboto/Roboto-VariableFont_wdth,wght.ttf',
  variable: '--font-roboto',
  display: 'swap',
});

export const openSans = localFont({
  src: '../../public/fonts/Open_Sans/OpenSans-VariableFont_wdth,wght.ttf',
  variable: '--font-open-sans',
  display: 'swap',
});

export const lato = localFont({
  src: '../../public/fonts/Lato/Lato-Regular.ttf',
  variable: '--font-lato',
  display: 'swap',
});

export const montserrat = localFont({
  src: '../../public/fonts/Montserrat/Montserrat-VariableFont_wght.ttf',
  variable: '--font-montserrat',
  display: 'swap',
});

export const poppins = localFont({
  src: '../../public/fonts/Poppins/Poppins-Regular.ttf',
  variable: '--font-poppins',
  display: 'swap',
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
  url: "https://colorsanity-next.netlify.app/",
  name: "ColorSanity",
  title: "ColorSanity: Effortless Theme & Design System Management",
  description:
    "ColorSanity helps designers and developers build and manage consistent design systems with ease. Create, customize, and share colors, fonts, and UI themes effortlessly.",
  shortDescription:
    "Build, customize, and manage colors, fonts, and design systems effortlessly.",

  keywords:
    "color management, design system, theme builder, font management, UI customization, tailwind themes, design tools, web design, UI toolkit, style guide generator, typography manager, brand consistency, theme customization, scalable design system",

  author: "Manjunath R",
  category: "Design, Themes, UI, Tools",

  ogImage: "/opengraph-image.png",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/apple-touch-icon.png",
  },
  languages: {
    "en-US": "/en-US",
    "es-ES": "/es-ES",
  },

  twitterHandle: "@ColorSanityApp",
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
    languages: siteConfig.languages,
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