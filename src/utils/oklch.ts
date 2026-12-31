/**
 * The few color formulas the app needs. The full color library is much larger, so only the
 * preview page, which reads named and hsl() colors, loads it. The tests compare the two.
 */
export type Oklch = readonly [lightness: number, chroma: number, hue: number];
type Triple = readonly [number, number, number];

// From Björn Ottosson, "A perceptual color space for image processing".
const RGB_TO_LMS = [
  [0.4122214708, 0.5363325363, 0.0514459929],
  [0.2119034982, 0.6806995451, 0.1073969566],
  [0.0883024619, 0.2817188376, 0.6299787005],
] as const;
const LMS_TO_LAB = [
  [0.2104542553, 0.793617785, -0.0040720468],
  [1.9779984951, -2.428592205, 0.4505937099],
  [0.0259040371, 0.7827717662, -0.808675766],
] as const;
const LAB_TO_LMS = [
  [1, 0.3963377774, 0.2158037573],
  [1, -0.1055613458, -0.0638541728],
  [1, -0.0894841775, -1.291485548],
] as const;
const LMS_TO_RGB = [
  [4.0767416621, -3.3077115913, 0.2309699292],
  [-1.2684380046, 2.6097574011, -0.3413193965],
  [-0.0041960863, -0.7034186147, 1.707614701],
] as const;
const LUMINANCE = [0.2126390059, 0.7151686788, 0.0721923154] as const;

// Allows for rounding at the edge of sRGB.
const GAMUT_TOLERANCE = 0.000075;
const DEGREES = 180 / Math.PI;

const dot = (a: Triple, b: Triple): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const multiply = (matrix: readonly [Triple, Triple, Triple], value: Triple): Triple => [
  dot(matrix[0], value),
  dot(matrix[1], value),
  dot(matrix[2], value),
];
const mapTriple = ([a, b, c]: Triple, change: (value: number) => number): Triple => [
  change(a),
  change(b),
  change(c),
];

const toLinear = (value: number): number =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
const fromLinear = (value: number): number =>
  value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;

/** Expects "#" and six digits. */
const hexToLinear = (hex: string): Triple => {
  const value = Number.parseInt(hex.slice(1), 16);
  return mapTriple([value >> 16, (value >> 8) & 255, value & 255], (part) => toLinear(part / 255));
};

/** Red, green and blue from 0 to 1. Values outside that range are not in sRGB. */
const oklchToRgb = ([l, c, h]: Oklch): Triple => {
  const lab: Triple = [l, c * Math.cos(h / DEGREES), c * Math.sin(h / DEGREES)];
  const lms = mapTriple(multiply(LAB_TO_LMS, lab), (value) => value ** 3);
  return mapTriple(multiply(LMS_TO_RGB, lms), fromLinear);
};

export const hexToOklch = (hex: string): Oklch => {
  const lms = mapTriple(multiply(RGB_TO_LMS, hexToLinear(hex)), Math.cbrt);
  const [l, a, b] = multiply(LMS_TO_LAB, lms);
  return [l, Math.hypot(a, b), (Math.atan2(b, a) * DEGREES + 360) % 360];
};

export const isInSrgb = (color: Oklch): boolean =>
  oklchToRgb(color).every((part) => part >= -GAMUT_TOLERANCE && part <= 1 + GAMUT_TOLERANCE);

export const oklchToHex = (color: Oklch): string => {
  const digits = oklchToRgb(color).map((part) =>
    Math.round(Math.min(Math.max(part, 0), 1) * 255)
      .toString(16)
      .padStart(2, '0'),
  );
  return `#${digits.join('')}`;
};

/** The WCAG 2 contrast ratio, from 1 to 21. */
export const contrast = (a: string, b: string): number => {
  const [first, second] = [a, b].map((hex) => dot(LUMINANCE, hexToLinear(hex)));
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};
