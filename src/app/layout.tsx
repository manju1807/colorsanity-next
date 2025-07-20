import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '@/components/themes/theme-provider';
import StoreProvider from '@/providers/store-provider';
import MainLayout from '@/components/layout/MainLayout';

// Load all fonts
const manrope = localFont({
  src: '../../public/fonts/Manrope/Manrope-VariableFont_wght.ttf',
  variable: '--font-manrope',
  display: 'swap',
});

const inter = localFont({
  src: '../../public/fonts/Inter/Inter-VariableFont_opsz,wght.ttf',
  variable: '--font-inter',
  display: 'swap',
});

const roboto = localFont({
  src: '../../public/fonts/Roboto/Roboto-VariableFont_wdth,wght.ttf',
  variable: '--font-roboto',
  display: 'swap',
});

const openSans = localFont({
  src: '../../public/fonts/Open_Sans/OpenSans-VariableFont_wdth,wght.ttf',
  variable: '--font-open-sans',
  display: 'swap',
});

const lato = localFont({
  src: '../../public/fonts/Lato/Lato-Regular.ttf',
  variable: '--font-lato',
  display: 'swap',
});

const montserrat = localFont({
  src: '../../public/fonts/Montserrat/Montserrat-VariableFont_wght.ttf',
  variable: '--font-montserrat',
  display: 'swap',
});

const poppins = localFont({
  src: '../../public/fonts/Poppins/Poppins-Regular.ttf',
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Next.js Starter Template 2025',
  description: 'A modern Next.js application with React 19, TypeScript, and shadcn/ui',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${inter.variable} ${roboto.variable} ${openSans.variable} ${lato.variable} ${montserrat.variable} ${poppins.variable} font-sans antialiased`}
      >
        <StoreProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <MainLayout>{children}</MainLayout>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
