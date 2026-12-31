import { applyOpacityToColor } from './colorUtils';

const DEFAULT_ANGLE = 90;
const MAX_COLORS = 12;
// Only plain colour values are accepted, so a crafted link cannot inject other CSS.
const COLOR_PATTERN =
  /^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|rgba|hsl|hsla|oklch)\([\d\s.,%/deg-]+\))$/i;

export interface PreviewData {
  name: string;
  background: string;
}

type ReadableParams = Pick<URLSearchParams, 'get'>;

const isColor = (value: unknown): value is string =>
  typeof value === 'string' && COLOR_PATTERN.test(value.trim());

const readNumber = (value: string | null, min: number, max: number, fallback: number): number => {
  if (value === null || value.trim() === '') return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(Math.max(parsed, min), max) : fallback;
};

const readGradientColors = (value: string | null): string[] => {
  try {
    const parsed: unknown = JSON.parse(value ?? '');
    const isValid =
      Array.isArray(parsed) &&
      parsed.length >= 2 &&
      parsed.length <= MAX_COLORS &&
      parsed.every(isColor);
    return isValid ? parsed : [];
  } catch {
    return [];
  }
};

/** Reads the query string built by the colour cards. Returns null when it is not usable. */
export const parsePreviewParams = (params: ReadableParams): PreviewData | null => {
  const name = params.get('name')?.trim() || 'Untitled';
  const opacity = readNumber(params.get('opacity'), 0, 1, 1);

  if (params.get('type') === 'solid') {
    const color = params.get('color');
    return isColor(color) ? { name, background: applyOpacityToColor(color, opacity) } : null;
  }

  const colors = readGradientColors(params.get('colors'));
  if (colors.length === 0) return null;

  const stops = colors.map((color) => applyOpacityToColor(color, opacity)).join(', ');
  switch (params.get('direction')) {
    case 'radial':
      return { name, background: `radial-gradient(circle, ${stops})` };
    case 'conic':
      return { name, background: `conic-gradient(${stops})` };
    default: {
      const angle = readNumber(params.get('angle'), 0, 360, DEFAULT_ANGLE);
      return { name, background: `linear-gradient(${angle}deg, ${stops})` };
    }
  }
};
