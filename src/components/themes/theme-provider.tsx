'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import ThemeSync from './ThemeSync';
import ReduxThemeProvider from './ReduxThemeProvider';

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
