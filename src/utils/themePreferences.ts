import { FONT_FAMILIES, type FontFamily } from '@/constants/fonts';
import { THEME_PRESETS } from '@/constants/theme';
import type { PresetTheme } from '@/types/theme';

export const THEME_STORAGE_KEY = 'themePreferences';
const VERSION = 2;

// What version 1 saved for people who never opened the theme panel.
const OLD_DEFAULTS = { currentTheme: 'zinc', fontFamily: 'manrope', borderRadius: 0.625 };

// Written by hand, because a schema library would add more than 100 KB of script to every page.
const oneOf = <T extends string>(choices: Record<T, unknown>, value: unknown): T | undefined =>
  typeof value === 'string' && Object.hasOwn(choices, value) ? (value as T) : undefined;

const between = (min: number, max: number, value: unknown): number | undefined =>
  typeof value === 'number' && value >= min && value <= max ? value : undefined;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

export type ThemePreferences = Partial<{
  currentTheme: PresetTheme;
  fontFamily: FontFamily;
  borderRadius: number;
  borderWidth: number;
}>;

/** Reads saved preferences. Anything unknown or damaged is left out, so the default applies. */
export const readThemePreferences = (saved: string | null): ThemePreferences => {
  if (!saved) return {};
  try {
    const stored: unknown = JSON.parse(saved);
    if (!isRecord(stored)) return {};
    const version = typeof stored.version === 'number' ? stored.version : 1;
    const preferences: ThemePreferences = {
      currentTheme: oneOf<PresetTheme>(THEME_PRESETS, stored.currentTheme),
      fontFamily: oneOf<FontFamily>(FONT_FAMILIES, stored.fontFamily),
      borderRadius: between(0, 1.5, stored.borderRadius),
      borderWidth: between(0, 4, stored.borderWidth),
    };
    const isOldDefault = (key: string, value: unknown) =>
      version < VERSION && OLD_DEFAULTS[key as keyof typeof OLD_DEFAULTS] === value;
    return Object.fromEntries(
      Object.entries(preferences).filter(
        ([key, value]) => value !== undefined && !isOldDefault(key, value),
      ),
    );
  } catch {
    return {};
  }
};

export const writeThemePreferences = (preferences: Required<ThemePreferences>): string => {
  const { currentTheme, fontFamily, borderRadius, borderWidth } = preferences;
  return JSON.stringify({ version: VERSION, currentTheme, fontFamily, borderRadius, borderWidth });
};
