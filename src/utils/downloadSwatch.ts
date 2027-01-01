import type { CardOptions, ColorData } from '@/types/colors';
import { applyOpacityToColor } from './colorUtils';
import { downloadUrl } from './downloadFile';
import { notify } from './notify';
import { colorsOf } from './swatch';

const WIDTH = 1200;
const HEIGHT = 800;

const createFill = (context: CanvasRenderingContext2D, { direction, angle }: CardOptions) => {
  const [x, y] = [WIDTH / 2, HEIGHT / 2];
  if (direction === 'radial') return context.createRadialGradient(x, y, 0, x, y, Math.hypot(x, y));
  if (direction === 'conic') return context.createConicGradient(-Math.PI / 2, x, y);

  // CSS measures the angle clockwise from "up", and stretches the line to reach the corners.
  const turn = (angle * Math.PI) / 180;
  const [dx, dy] = [Math.sin(turn), -Math.cos(turn)];
  const half = (Math.abs(WIDTH * dx) + Math.abs(HEIGHT * dy)) / 2;
  return context.createLinearGradient(x - dx * half, y - dy * half, x + dx * half, y + dy * half);
};

/** Saves the color or gradient as a PNG that matches what the page shows. */
export const downloadSwatch = (data: ColorData, options: CardOptions): void => {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is not available');

    const colors = colorsOf(data).map((color) => applyOpacityToColor(color, options.opacity));
    if (colors.length === 1) {
      context.fillStyle = colors[0];
    } else {
      const fill = createFill(context, options);
      colors.forEach((color, i) => {
        fill.addColorStop(i / (colors.length - 1), color);
      });
      context.fillStyle = fill;
    }
    context.fillRect(0, 0, WIDTH, HEIGHT);
    downloadUrl(canvas.toDataURL('image/png'), `${data.name}.png`);
    notify('success', `Saved ${data.name}.png`);
  } catch (error) {
    console.error('Failed to save image', error);
    notify('error', 'Could not save the image. Please try again.');
  }
};
