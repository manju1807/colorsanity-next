import './globals.css';
import { ThemeProvider } from '@/components/themes/theme-provider';
import StoreProvider from '@/providers/store-provider';
import MainLayout from '@/components/layout/MainLayout';
import { inter, lato, manrope, metadata, openSans, poppins, montserrat, roboto, viewport } from '@/config/config';

export { metadata, viewport };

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
