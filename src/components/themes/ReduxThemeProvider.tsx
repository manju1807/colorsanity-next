'use client';

import { useEffect, useState } from 'react';
import { FONT_FAMILIES } from '@/constants/fonts';
import { DEFAULT_THEME_SETTINGS, THEME_PRESETS } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { loadPreferences, type ThemeState } from '@/store/slices/themeSlice';
import {
  readThemePreferences,
  THEME_STORAGE_KEY,
  writeThemePreferences,
} from '@/utils/themePreferences';

const applyTheme = (theme: ThemeState) => {
  const { style } = document.documentElement;
  // The stylesheet already holds the defaults. Writing them again would restyle the whole page.
  const apply = (name: string, value: string, isDefault: boolean) =>
    isDefault ? style.removeProperty(name) : style.setProperty(name, value);

  const { radius, borderWidth } = DEFAULT_THEME_SETTINGS;
  apply('--radius', `${theme.borderRadius}rem`, theme.borderRadius === radius);
  apply('--border-width', `${theme.borderWidth}px`, theme.borderWidth === borderWidth);
  apply('--font-family', FONT_FAMILIES[theme.fontFamily], theme.fontFamily === 'inter');

  const colors = THEME_PRESETS[theme.currentTheme][theme.colorScheme];
  for (const [name, value] of Object.entries(colors)) {
    if (name === 'radius') continue;
    apply(`--${name}`, value, theme.currentTheme === 'signature');
  }
};

export default function ReduxThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      dispatch(loadPreferences(readThemePreferences(localStorage.getItem(THEME_STORAGE_KEY))));
    } catch (error) {
      console.error('Failed to read theme preferences', error);
    }
    setIsLoaded(true);
  }, [dispatch]);

  useEffect(() => {
    if (!isLoaded) return;
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, writeThemePreferences(theme));
    } catch (error) {
      console.error('Failed to save theme preferences', error);
    }
  }, [theme, isLoaded]);

  return <>{children}</>;
}
