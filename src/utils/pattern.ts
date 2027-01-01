import tints from '@/constants/data/tints.json';
import { PATTERN_IDS, PATTERNS, type Pattern, type PatternId } from '@/constants/patterns';
import { parseHex } from './palette';

export const FADES = { none: 'None', middle: 'Middle', edges: 'Edges', down: 'Bottom' } as const;
export type Fade = keyof typeof FADES;

export interface PatternOptions {
  pattern: PatternId;
  ink: string;
  background: string;
  isTransparent: boolean;
  /** 1 is the drawn size. */
  size: number;
  /** Line width in pixels, whatever the size. */
  line: number;
  opacity: number;
  /** Degrees. Only tiles turn; a scene has a fixed top and bottom. */
  angle: number;
  /** Where the pattern fades out, to leave room for text. */
  fade: Fade;
}

export interface Canvas {
  width: number;
  height: number;
}

export const LIMITS = {
  size: { min: 0.5, max: 3, step: 0.05 },
  line: { min: 0.5, max: 4, step: 0.1 },
  opacity: { min: 0.05, max: 1, step: 0.01 },
  angle: { min: 0, max: 90, step: 1 },
} as const;

export const CANVASES = {
  hero: { name: 'Hero', width: 1440, height: 800 },
  wide: { name: 'Full HD', width: 1920, height: 1080 },
  social: { name: 'Social', width: 1200, height: 630 },
} as const;
export type CanvasId = keyof typeof CANVASES;

export const DEFAULT_PATTERN: PatternOptions = {
  pattern: 'contours',
  ink: '#5eead4',
  background: '#0b3b44',
  isTransparent: false,
  size: 1,
  line: 1.2,
  opacity: 0.5,
  angle: 0,
  fade: 'middle',
};

const round = (value: number): number => Math.round(value * 100) / 100;

// White keeps the pattern and black hides it.
const FADE_FILLS: Record<Exclude<Fade, 'none'>, string> = {
  middle:
    '<radialGradient id="fade" r=".62"><stop offset=".15" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>',
  edges:
    '<radialGradient id="fade" r=".6"><stop offset=".1" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>',
  down: '<linearGradient id="fade" x2="0" y2="1"><stop offset=".1" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>',
};

// Colors are checked again here, because they are written into markup and CSS.
const inkOf = ({ ink }: PatternOptions): string => parseHex(ink) ?? DEFAULT_PATTERN.ink;
const backgroundOf = ({ background }: PatternOptions): string =>
  parseHex(background) ?? DEFAULT_PATTERN.background;

const drawInk = (options: PatternOptions, line: number, drawing: string): string => {
  const ink = inkOf(options);
  const filled = drawing.replaceAll('class="ink"', `fill="${ink}" stroke="none"`);
  return `<g fill="none" stroke="${ink}" stroke-width="${round(line)}" stroke-linecap="round">${filled}</g>`;
};

const drawBackground = (options: PatternOptions): string =>
  options.isTransparent ? '' : `<rect width="100%" height="100%" fill="${backgroundOf(options)}"/>`;

const openSvg = (width: number, height: number, viewBox: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${round(width)}" height="${round(height)}" viewBox="${viewBox}">`;

const drawMask = (fade: Fade, { width, height }: Canvas): string =>
  fade === 'none'
    ? ''
    : `${FADE_FILLS[fade]}<mask id="mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="url(#fade)"/></mask>`;

/** The pattern drawn across a whole canvas, ready to save as a file. */
export const buildPatternSvg = (options: PatternOptions, canvas: Canvas): string => {
  const pattern: Pattern = PATTERNS[options.pattern];
  const { width, height } = canvas;
  const { size, line, angle, opacity, fade } = options;
  const mask = drawMask(fade, canvas);
  const layer = `opacity="${round(opacity)}"${mask && ' mask="url(#mask)"'}`;
  const open = openSvg(width, height, `0 0 ${width} ${height}`);

  if (pattern.kind === 'scene') {
    const drawing = drawInk(options, line, pattern.draw({ width, height, size }));
    return `${open}${mask && `<defs>${mask}</defs>`}${drawBackground(options)}<g ${layer}>${drawing}</g></svg>`;
  }

  // The line is thinned by the scale that follows, so it keeps its width in pixels.
  const thin = line / size;
  const turn = angle ? ` rotate(${angle})` : '';
  const tile = `<pattern id="tile" width="${pattern.width}" height="${pattern.height}" patternUnits="userSpaceOnUse" patternTransform="scale(${size})${turn}">${drawInk(options, thin, pattern.draw(thin))}</pattern>`;
  return `${open}<defs>${tile}${mask}</defs>${drawBackground(options)}<rect width="${width}" height="${height}" fill="url(#tile)" ${layer}/></svg>`;
};

/** A fade or a turned tile needs the whole canvas. Everything else can repeat one small tile. */
export const canRepeat = ({ pattern, fade, angle }: PatternOptions): boolean =>
  PATTERNS[pattern].kind === 'tile' && fade === 'none' && angle === 0;

/** One tile, which repeats without a seam. Only for options that pass canRepeat. */
export const buildTileSvg = (options: PatternOptions): string => {
  const pattern: Pattern = PATTERNS[options.pattern];
  if (pattern.kind !== 'tile') throw new Error(`${options.pattern} does not repeat`);
  const { width, height } = pattern;
  const thin = options.line / options.size;
  const open = openSvg(width * options.size, height * options.size, `0 0 ${width} ${height}`);
  return `${open}${drawBackground(options)}<g opacity="${round(options.opacity)}">${drawInk(options, thin, pattern.draw(thin))}</g></svg>`;
};

/** Escapes only what would end or break a CSS url(), so the code stays short. */
export const toCssUrl = (markup: string): string =>
  `url("data:image/svg+xml,${markup
    .replaceAll('%', '%25')
    .replaceAll('"', "'")
    .replaceAll('#', '%23')
    .replaceAll('<', '%3C')
    .replaceAll('>', '%3E')}")`;

export const buildPatternCss = (options: PatternOptions, canvas: Canvas): string => {
  // The background color stays outside the picture, where it is easy to change.
  const drawing = { ...options, isTransparent: true };
  const color = options.isTransparent ? '' : `background-color: ${backgroundOf(options)};\n`;
  if (canRepeat(options)) return `${color}background-image: ${toCssUrl(buildTileSvg(drawing))};`;
  return `${color}background-image: ${toCssUrl(buildPatternSvg(drawing, canvas))};\nbackground-position: center;\nbackground-size: cover;`;
};

export const buildPatternHref = (options: PatternOptions): string => {
  const params = new URLSearchParams({
    pattern: options.pattern,
    ink: options.ink.slice(1),
    background: options.background.slice(1),
    size: String(options.size),
    line: String(options.line),
    opacity: String(options.opacity),
    angle: String(options.angle),
    fade: options.fade,
    ...(options.isTransparent && { transparent: '1' }),
  });
  return `/patterns?${params}`;
};

const readNumber = (
  text: string | null,
  { min, max }: { min: number; max: number },
  fallback: number,
): number => {
  const value = text?.trim() ? Number(text) : Number.NaN;
  return Number.isFinite(value) ? round(Math.min(Math.max(value, min), max)) : fallback;
};

/** Reads a shared link. A damaged part falls back to its default. */
export const parsePatternParams = (params: Pick<URLSearchParams, 'get'>): PatternOptions => {
  const pattern = params.get('pattern') ?? '';
  const fade = params.get('fade') ?? '';
  const initial = DEFAULT_PATTERN;
  return {
    pattern: Object.hasOwn(PATTERNS, pattern) ? (pattern as PatternId) : initial.pattern,
    ink: parseHex(params.get('ink') ?? '') ?? initial.ink,
    background: parseHex(params.get('background') ?? '') ?? initial.background,
    isTransparent: params.get('transparent') === '1',
    size: readNumber(params.get('size'), LIMITS.size, initial.size),
    line: readNumber(params.get('line'), LIMITS.line, initial.line),
    opacity: readNumber(params.get('opacity'), LIMITS.opacity, initial.opacity),
    angle: readNumber(params.get('angle'), LIMITS.angle, initial.angle),
    fade: Object.hasOwn(FADES, fade) ? (fade as Fade) : initial.fade,
  };
};

// Background and ink steps that stay calm behind text.
const PAIRS = [
  ['950', '400'],
  ['900', '300'],
  ['50', '600'],
  ['100', '500'],
] as const;

const pick = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

/** Another pattern in another color family. Every other setting is kept. */
export const shufflePattern = (options: PatternOptions): PatternOptions => {
  const [background, ink] = pick(PAIRS);
  const family = pick(Object.values(tints));
  return {
    ...options,
    pattern: pick(PATTERN_IDS.filter((id) => id !== options.pattern)),
    background: family[background].hex.toLowerCase(),
    ink: family[ink].hex.toLowerCase(),
  };
};
