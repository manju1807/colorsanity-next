'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch';

interface ColorInfo {
  className: string;
  rgb: string;
  hsl: string;
  hex: string;
  oklch?: string;
}

interface ColorPaletteProps {
  colors: Record<string, Record<string, ColorInfo>>;
  format: ColorFormat;
}

export default function ColorPalette({ colors, format }: ColorPaletteProps) {
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const getFormattedValue = (colorInfo: ColorInfo): string => {
    switch (format) {
      case 'rgb':
        return `rgb(${colorInfo.rgb})`;
      case 'hsl':
        return `hsl(${colorInfo.hsl})`;
      case 'oklch':
        return colorInfo.oklch ? `oklch(${colorInfo.oklch})` : colorInfo.hex;
      default:
        return colorInfo.hex;
    }
  };

  const getDisplayValue = (colorInfo: ColorInfo): string => {
    switch (format) {
      case 'rgb':
        return colorInfo.rgb;
      case 'hsl':
        return colorInfo.hsl;
      case 'oklch':
        return colorInfo.oklch || colorInfo.hex;
      default:
        return colorInfo.hex;
    }
  };

  const handleCopy = async (colorName: string, shade: string, colorInfo: ColorInfo) => {
    const textToCopy = getFormattedValue(colorInfo);
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedStates((prev) => ({ ...prev, [`${colorName}-${shade}`]: true }));

      toast.success(`Copied ${colorName}-${shade} to clipboard`, {
        description: textToCopy,
        duration: 2000,
      });

      setTimeout(() => {
        setCopiedStates((prev) => ({ ...prev, [`${colorName}-${shade}`]: false }));
      }, 2000);
    } catch {
      toast.error('Failed to copy color value', {
        description: textToCopy,
        duration: 3000,
      });
    }
  };

  return (
    <div className="w-full space-y-4 md:space-y-8 px-2 md:px-0">
      {Object.entries(colors).map(([colorName, shades]) => (
        <div key={colorName} className="space-y-2">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-1 md:gap-0">
            <h3 className="text-sm md:text-base font-semibold capitalize text-foreground">
              {colorName}
            </h3>
            <div className="text-xs md:text-sm text-muted-foreground">Format: {format}</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-11 gap-2">
            {Object.entries(shades).map(([shade, colorInfo]) => (
              <Tooltip key={shade}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Copy ${colorName}-${shade} ${format} value`}
                    className="group relative text-left flex flex-col rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full"
                    onClick={() => handleCopy(colorName, shade, colorInfo)}
                  >
                    {/* Copy Button - always visible on mobile */}
                    <span
                      aria-hidden="true"
                      className="absolute flex items-center justify-center top-2 right-2 z-10 p-1 h-5 w-5 md:h-6 md:w-6 rounded-full bg-white/10 backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200"
                    >
                      {copiedStates[`${colorName}-${shade}`] ? (
                        <Check className="w-2.5 h-2.5 md:w-3 md:h-3 text-green-500" />
                      ) : (
                        <Copy className="w-2.5 h-2.5 md:w-3 md:h-3 text-gray-100" />
                      )}
                    </span>

                    {/* Color Display */}
                    <span
                      className="block h-12 sm:h-16 md:h-20 lg:h-24 w-full flex-grow"
                      style={{ backgroundColor: colorInfo.hex }}
                    ></span>

                    {/* Color Info - adjusted for mobile */}
                    <span className="block px-2 py-1 md:px-3 md:py-2 text-[10px] sm:text-xs bg-background">
                      <span className="block font-medium text-foreground truncate">{shade}</span>
                      <span className="block text-muted-foreground font-mono break-all line-clamp-2">
                        {getDisplayValue(colorInfo)}
                      </span>
                    </span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" align="center" className="max-w-[200px]">
                  <div className="text-center">
                    <div className="font-medium text-xs md:text-sm mb-1">Click to copy</div>
                    <div className="text-[10px] md:text-xs font-mono break-all">
                      {getFormattedValue(colorInfo)}
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
