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
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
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
