'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import * as React from 'react';
import ReduxThemeProvider from './ReduxThemeProvider';
import ThemeSync from './ThemeSync';

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <ThemeSync />
      <ReduxThemeProvider>{children}</ReduxThemeProvider>
    </NextThemesProvider>
  );
}
