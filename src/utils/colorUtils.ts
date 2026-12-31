// utils/colorUtils.ts
import Color from 'colorjs.io';
import type { ColorData } from '@/types/colors';

export const oklchToHex = (oklchStr: string): string => {
  try {
    // Handle different OKLCH formats
    let match = oklchStr.match(/oklch\(([^)]+)\)/);
    if (!match) {
      // Try without oklch() wrapper
      match = oklchStr.match(/^([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)$/);
    }

    if (!match) {
      console.warn('Could not parse OKLCH format:', oklchStr);
      return '#ffffff';
    }

    const values = match[1].split(/\s*,\s*/);
    if (values.length < 3) {
      console.warn('Invalid OKLCH values:', values);
      return '#ffffff';
    }

    const [L, C, H] = values.map((v) => parseFloat(v.trim()));

    // Handle edge cases
    if (L === 0) return '#000000';
    if (L === 1 && C === 0) return '#ffffff';

    // Create color object and convert to hex
    const color = new Color('oklch', [L, C, H]);
    return color.to('srgb').toString({ format: 'hex' });
  } catch (error) {
    console.error('Error converting oklch to hex:', error);
    return '#ffffff'; // fallback to white
  }
};

// Function to convert any color format to hex
export const anyColorToHex = (colorStr: string): string => {
  try {
    // If it's already a hex color, return it
    if (colorStr.startsWith('#')) {
      return colorStr;
    }

    // If it's a named color, try to convert it
    if (!colorStr.includes('(')) {
      const color = new Color(colorStr);
      return color.to('srgb').toString({ format: 'hex' });
    }

    // Try to parse as different color formats
    const color = new Color(colorStr);
    return color.to('srgb').toString({ format: 'hex' });
  } catch (error) {
    console.error('Error converting color to hex:', colorStr, error);
    return '#ffffff'; // fallback to white
  }
};

export const applyOpacityToColor = (color: string, opacity: number): string => {
  if (color.startsWith('oklch(')) {
    const hex = oklchToHex(color);
    return applyOpacityToColor(hex, opacity);
  }
  if (color.startsWith('rgb(')) {
    return color.replace('rgb(', 'rgba(').replace(')', `, ${opacity})`);
  } else if (color.startsWith('#')) {
    const digits = color.slice(1);
    const hex = digits.length === 3 ? digits.replace(/./g, '$&$&') : digits;
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  return color;
};

// Function to completely sanitize an element of unsupported color formats
export const sanitizeOklchColors = (element: HTMLElement) => {
  // Get computed styles
  const computedStyle = window.getComputedStyle(element);

  // List of all color-related properties
  const colorProperties = [
    'backgroundColor',
    'color',
    'borderColor',
    'outlineColor',
    'borderTopColor',
    'borderRightColor',
    'borderBottomColor',
    'borderLeftColor',
    'fill',
    'stroke',
  ];

  // Convert all unsupported color formats to hex
  colorProperties.forEach((prop) => {
    const value = computedStyle.getPropertyValue(prop);
    if (
      value &&
      (value.includes('oklch') ||
        value.includes('lab') ||
        value.includes('lch') ||
        value.includes('hsl') ||
        value.includes('hwb'))
    ) {
      try {
        const hexColor = anyColorToHex(value);
        element.style.setProperty(prop, hexColor);
      } catch (error) {
        console.warn('Failed to convert color:', value, error);
        // Set a safe fallback
        if (prop === 'backgroundColor') {
          element.style.setProperty(prop, '#ffffff');
        } else if (prop === 'color') {
          element.style.setProperty(prop, '#000000');
        } else {
          element.style.setProperty(prop, '#e5e7eb');
        }
      }
    }
  });

  // Handle CSS custom properties
  const cssVars = [
    '--background',
    '--foreground',
    '--card',
    '--card-foreground',
    '--popover',
    '--popover-foreground',
    '--primary',
    '--primary-foreground',
    '--secondary',
    '--secondary-foreground',
    '--muted',
    '--muted-foreground',
    '--accent',
    '--accent-foreground',
    '--destructive',
    '--destructive-foreground',
    '--border',
    '--input',
    '--ring',
  ];

  cssVars.forEach((varName) => {
    const value = computedStyle.getPropertyValue(varName);
    if (
      value &&
      (value.includes('oklch') ||
        value.includes('lab') ||
        value.includes('lch') ||
        value.includes('hsl') ||
        value.includes('hwb'))
    ) {
      try {
        const hexColor = anyColorToHex(value);
        element.style.setProperty(varName, hexColor);
      } catch (error) {
        console.warn('Failed to convert CSS variable:', varName, value, error);
        // Set safe fallbacks based on variable name
        if (
          varName.includes('background') ||
          varName.includes('card') ||
          varName.includes('popover')
        ) {
          element.style.setProperty(varName, '#ffffff');
        } else if (varName.includes('foreground') || varName.includes('text')) {
          element.style.setProperty(varName, '#000000');
        } else if (varName.includes('border')) {
          element.style.setProperty(varName, '#e5e7eb');
        } else {
          element.style.setProperty(varName, '#6b7280');
        }
      }
    }
  });

  // Remove any CSS classes that might contain unsupported colors
  const classList = element.classList;
  for (let i = classList.length - 1; i >= 0; i--) {
    const className = classList[i];
    if (
      className.includes('oklch') ||
      className.includes('lab') ||
      className.includes('lch') ||
      className.includes('bg-') ||
      className.includes('text-')
    ) {
      element.classList.remove(className);
    }
  }
};

// Function to create a simple canvas fallback
export const createSimpleCanvas = (colorData: ColorData) => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  canvas.width = 800;
  canvas.height = 400;

  // Draw the background based on the color data
  if ('colors' in colorData) {
    const { colors } = colorData;
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    colors.forEach((color: string, index: number) => {
      gradient.addColorStop(index / (colors.length - 1), color);
    });
    ctx.fillStyle = gradient;
  } else {
    const { color } = colorData;
    ctx.fillStyle = color;
  }

  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Add text
  ctx.fillStyle = '#000000';
  ctx.font = '24px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(colorData.name || 'Color', canvas.width / 2, canvas.height / 2);

  return canvas;
};
