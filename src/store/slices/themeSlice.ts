// src/store/themeSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FontFamily } from '@/constants/fonts';
import { DEFAULT_THEME_SETTINGS, THEME_PRESETS } from '@/constants/theme';
import type { PresetTheme } from '@/types/theme';
import type { ThemePreferences } from '@/utils/themePreferences';

type ColorScheme = 'light' | 'dark';

export interface ThemeState {
  colorScheme: ColorScheme;
  currentTheme: PresetTheme;
  fontFamily: FontFamily;
  borderRadius: number;
  borderWidth: number;
}

const initialState: ThemeState = {
  colorScheme: 'light',
  currentTheme: 'signature',
  fontFamily: 'inter',
  borderRadius: DEFAULT_THEME_SETTINGS.radius,
  borderWidth: DEFAULT_THEME_SETTINGS.borderWidth,
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setColorScheme: (state, action: PayloadAction<ColorScheme>) => {
      state.colorScheme = action.payload;
    },
    setTheme: (state, action: PayloadAction<PresetTheme>) => {
      state.currentTheme = action.payload;
    },
    setFontFamily: (state, action: PayloadAction<FontFamily>) => {
      state.fontFamily = action.payload;
    },
    setBorderRadius: (state, action: PayloadAction<number>) => {
      state.borderRadius = action.payload;
    },
    setBorderWidth: (state, action: PayloadAction<number>) => {
      state.borderWidth = action.payload;
    },
    loadPreferences: (state, action: PayloadAction<ThemePreferences>) => ({
      ...state,
      ...action.payload,
    }),
    // Light or dark is owned by next-themes, so a reset must not change it.
    resetTheme: (state) => ({ ...initialState, colorScheme: state.colorScheme }),
  },
});

export const {
  setColorScheme,
  setTheme,
  setFontFamily,
  setBorderRadius,
  setBorderWidth,
  loadPreferences,
  resetTheme,
} = themeSlice.actions;

export const selectCurrentTheme = (state: { theme: ThemeState }) => {
  const { colorScheme, currentTheme } = state.theme;
  return THEME_PRESETS[currentTheme][colorScheme];
};

export default themeSlice.reducer;
