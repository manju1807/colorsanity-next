import './globals.css';
import MainLayout from '@/components/layout/MainLayout';
import { ThemeProvider } from '@/components/themes/theme-provider';
import {
  geistMono,
  inter,
  lato,
  manrope,
  metadata,
  montserrat,
  openSans,
  poppins,
  roboto,
  viewport,
} from '@/config/config';
import StoreProvider from '@/providers/store-provider';
import { FONT_START_SCRIPT } from '@/utils/fontStart';

export { metadata, viewport };

// On <html>, so that --font-family, which is set on :root, can refer to them.
const fontVariables = [inter, geistMono, manrope, roboto, openSans, lato, montserrat, poppins]
  .map((font) => font.variable)
  .join(' ');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={fontVariables}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: built from constants, no user input */}
        <script dangerouslySetInnerHTML={{ __html: FONT_START_SCRIPT }} />
        <StoreProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <MainLayout>{children}</MainLayout>
          </ThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
