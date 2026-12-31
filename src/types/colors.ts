export interface SolidColor {
  name: string;
  color: string;
}

export interface GradientColor {
  name: string;
  colors: string[];
}

export type ColorData = SolidColor | GradientColor;

export type GradientDirection = 'linear' | 'radial' | 'conic';

export interface CardOptions {
  opacity: number;
  direction: GradientDirection;
  angle: number;
}
