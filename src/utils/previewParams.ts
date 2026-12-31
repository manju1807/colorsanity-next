import Color from 'colorjs.io';
import type { CardOptions, ColorData, GradientDirection } from '@/types/colors';
import { buildBackground, DEFAULT_OPTIONS } from './swatch';

const MAX_COLORS = 12;
// Only plain colour values are accepted, so a crafted link cannot inject other CSS.
const COLOR_PATTERN =
  /^(#[0-9a-f]{3}|#[0-9a-f]{6}|[a-z]{3,20}|(rgb|rgba|hsl|hsla|oklch)\([\d\s.,%/deg-]+\))$/i;

export interface PreviewData {
  name: string;
  background: string;
}

export interface PreviewSwatch {
  data: ColorData;
  options: CardOptions;
}

type ReadableParams = Pick<URLSearchParams, 'get'>;

/** Returns the color as hex, or null when it is not a color. Opacity has its own parameter. */
const readColor = (value: unknown): string | null => {
  if (typeof value !== 'string' || !COLOR_PATTERN.test(value.trim())) return null;
  if (value.trim().startsWith('#')) return value.trim();
  try {
    const [r, g, b] = new Color(value.trim()).to('srgb').coords;
    return new Color('srgb', [r, g, b]).toString({ format: 'hex', collapse: false });
  } catch {
    return null;
  }
};

const readNumber = (value: string | null, min: number, max: number, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(Math.max(parsed, min), max) : fallback;
};

const readDirection = (value: string | null): GradientDirection =>
  value === 'radial' || value === 'conic' ? value : 'linear';

const readGradientColors = (value: string | null): string[] => {
  try {
    const parsed: unknown = JSON.parse(value ?? '');
    if (!Array.isArray(parsed) || parsed.length < 2 || parsed.length > MAX_COLORS) return [];
    const colors = parsed.map(readColor);
    return colors.every((color) => color !== null) ? colors : [];
  } catch {
    return [];
  }
};

const readColorData = (params: ReadableParams): ColorData | null => {
  const name = params.get('name')?.trim() || 'Untitled';
  if (params.get('type') === 'solid') {
    const color = readColor(params.get('color'));
    return color ? { name, color } : null;
  }
  const colors = readGradientColors(params.get('colors'));
  return colors.length === 0 ? null : { name, colors };
};

/** Reads the query string built by the colour cards. Returns null when it is not usable. */
export const parsePreviewSwatch = (params: ReadableParams): PreviewSwatch | null => {
  const data = readColorData(params);
  if (!data) return null;
  return {
    data,
    options: {
      opacity: readNumber(params.get('opacity'), 0, 1, DEFAULT_OPTIONS.opacity),
      direction: readDirection(params.get('direction')),
      angle: readNumber(params.get('angle'), 0, 360, DEFAULT_OPTIONS.angle),
    },
  };
};

export const parsePreviewParams = (params: ReadableParams): PreviewData | null => {
  const swatch = parsePreviewSwatch(params);
  if (!swatch) return null;
  return {
    name: swatch.data.name,
    background: buildBackground(swatch.data, swatch.options),
  };
};
