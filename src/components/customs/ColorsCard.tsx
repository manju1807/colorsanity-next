'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import html2canvas from 'html2canvas';
import { Copy, Download, EllipsisVertical, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import type { CardOptions, ColorData, GradientColor, SolidColor } from '@/types/colors';
import {
  applyOpacityToColor,
  anyColorToHex,
  createSimpleCanvas,
} from '@/utils/colorUtils';

interface ColorCardProps {
  colorData: ColorData;
  className?: string;
}

export default function ColorCard({ colorData, className }: ColorCardProps) {
  const [options, setOptions] = useState<CardOptions>({
    opacity: 1,
    direction: 'linear',
    angle: 90,
  });
  const [popoverSide, setPopoverSide] = useState<'left' | 'right'>('right');
  const [popoverAlign, setPopoverAlign] = useState<'start' | 'center' | 'end'>('start');
  const [popoverSideOffset, setPopoverSideOffset] = useState(5);
  const downloadableRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);

  const isGradient = 'colors' in colorData;

  const backgroundStyle = useMemo(() => {
    const opacity = options.opacity;

    if (isGradient) {
      const { colors } = colorData as GradientColor;
      const { direction, angle } = options;

      const colorStops = colors
        .map((color: string) => applyOpacityToColor(color, opacity ?? 1))
        .join(', ');

      if (direction === 'linear') {
        return {
          background: `linear-gradient(${angle}deg, ${colorStops})`,
        };
      } else if (direction === 'radial') {
        return {
          background: `radial-gradient(circle, ${colorStops})`,
        };
      } else {
        return {
          background: `conic-gradient(${colorStops})`,
        };
      }
    } else {
      const { color } = colorData as SolidColor;
      // Convert any unsupported color format to hex for better compatibility
      const processedColor = anyColorToHex(color);
      return {
        backgroundColor: applyOpacityToColor(processedColor, opacity ?? 1),
      };
    }
  }, [colorData, options, isGradient]);

  const cssCode = useMemo(() => {
    const opacity = options.opacity;

    if (isGradient) {
      const { colors } = colorData as GradientColor;
      const { direction, angle } = options;

      const colorStops = colors
        .map((color: string) => applyOpacityToColor(color, opacity ?? 1))
        .join(', ');

      if (direction === 'linear') {
        return `background: linear-gradient(${angle}deg, ${colorStops});`;
      } else if (direction === 'radial') {
        return `background: radial-gradient(circle, ${colorStops});`;
      } else {
        return `background: conic-gradient(${colorStops});`;
      }
    } else {
      const { color } = colorData as SolidColor;
      return `background-color: ${applyOpacityToColor(color, opacity ?? 1)};`;
    }
  }, [colorData, options, isGradient]);

  const handleDownload = useCallback(async () => {
    if (!downloadableRef.current) return;

    try {
      if (controlsRef.current) controlsRef.current.classList.add('hidden');

      // Create a completely isolated div for download
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '-9999px';
      tempDiv.style.width = downloadableRef.current.offsetWidth + 'px';
      tempDiv.style.height = downloadableRef.current.offsetHeight + 'px';
      tempDiv.style.zIndex = '-9999';

      // Apply the background style directly with safe color conversion
      if (isGradient) {
        const { colors } = colorData as GradientColor;
        const { direction, angle } = options;

        const colorStops = colors
          .map((color: string) => {
            try {
              return anyColorToHex(color);
            } catch (error) {
              console.warn('Failed to convert gradient color:', color, error);
              return '#ffffff'; // fallback to white
            }
          })
          .join(', ');

        if (direction === 'linear') {
          tempDiv.style.background = `linear-gradient(${angle}deg, ${colorStops})`;
        } else if (direction === 'radial') {
          tempDiv.style.background = `radial-gradient(circle, ${colorStops})`;
        } else {
          tempDiv.style.background = `conic-gradient(${colorStops})`;
        }
      } else {
        const { color } = colorData as SolidColor;
        try {
          const processedColor = anyColorToHex(color);
          tempDiv.style.backgroundColor = processedColor;
        } catch (error) {
          console.warn('Failed to convert solid color:', color, error);
          tempDiv.style.backgroundColor = '#ffffff'; // fallback to white
        }
      }

      document.body.appendChild(tempDiv);

      // Wait a bit for the div to be properly rendered
      await new Promise((resolve) => setTimeout(resolve, 100));

      let canvas;
      try {
        // Try html2canvas with the simple div
        canvas = await html2canvas(tempDiv, {
          backgroundColor: '#ffffff',
          scale: 2,
          logging: false,
          useCORS: true,
          allowTaint: true,
          foreignObjectRendering: false,
          removeContainer: true,
          ignoreElements: (element) => {
            // Ignore any elements that might cause issues
            const tagName = element.tagName?.toLowerCase();
            return tagName === 'script' || tagName === 'style' || tagName === 'link';
          },
        });
      } catch (html2canvasError) {
        console.error('html2canvas failed, using fallback:', html2canvasError);
        // Use simple canvas fallback
        canvas = createSimpleCanvas(colorData, isGradient);
        if (!canvas) {
          throw new Error('Failed to create canvas');
        }
      }

      // Create download
      const img = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = img;
      a.download = `${colorData.name || 'color'}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      // Clean up
      document.body.removeChild(tempDiv);
      toast.success('Successfully downloaded image!');
    } catch (error) {
      console.error('Failed to download image', error);
      toast.error('Failed to download image!');
    } finally {
      if (controlsRef.current) controlsRef.current.classList.remove('hidden');
    }
  }, [colorData, isGradient, options]);

  const nonSettingsActions = useMemo(
    () => [
      {
        label: 'Download',
        icon: Download,
        handler: handleDownload,
      },
      {
        label: 'Preview',
        icon: Eye,
        handler: () => {
          const colorParams = new URLSearchParams();

          if (isGradient) {
            const gradientData = colorData as GradientColor;
            colorParams.set('type', 'gradient');
            colorParams.set('colors', JSON.stringify(gradientData.colors));
            colorParams.set('direction', options.direction || 'linear');
            colorParams.set('angle', (options.angle ?? 90).toString());
          } else {
            const solidData = colorData as SolidColor;
            colorParams.set('type', 'solid');
            colorParams.set('color', solidData.color);
          }

          colorParams.set('opacity', (options.opacity ?? 1).toString());
          colorParams.set('name', colorData.name || '');

          window.location.href = `/preview?${colorParams.toString()}`;
        },
      },
    ],
    [colorData, options, isGradient, handleDownload],
  );

  const copyCSS = useCallback(() => {
    try {
      navigator.clipboard.writeText(cssCode);
      toast.success('Successfully copied CSS code!');
    } catch (error) {
      console.error('Failed to copy CSS code', error);
      toast.error('Failed to copy CSS code!');
    }
  }, [cssCode]);

  const updatePopoverPosition = useCallback(() => {
    if (window.innerWidth < 768) {
      setPopoverSide('left');
      setPopoverAlign('start');
      setPopoverSideOffset(10);
    } else {
      setPopoverSide('right');
      setPopoverAlign('start');
      setPopoverSideOffset(5);
    }
  }, []);

  useEffect(() => {
    updatePopoverPosition();
    window.addEventListener('resize', updatePopoverPosition);
    return () => {
      window.removeEventListener('resize', updatePopoverPosition);
    };
  }, [updatePopoverPosition]);

  const handleDirectionChange = (value: string) => {
    setOptions((prev) => ({ ...prev, direction: value as 'linear' | 'radial' | 'conic' }));
  };

  const handleAngleChange = (value: number[]) => {
    if (value.length) {
      setOptions((prev) => ({ ...prev, angle: value[0] }));
    }
  };

  const handleOpacityChange = (value: number[]) => {
    if (value.length && value[0] !== undefined) {
      setOptions((prev) => ({ ...prev, opacity: Number(value[0].toFixed(2)) }));
    }
  };

  return (
    <div
      className={`relative group rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow bg-white ${className || ''}`}
    >
      <div id="downloadable" ref={downloadableRef} className="w-full h-48 relative">
        <div className="w-full h-full" style={backgroundStyle}></div>
      </div>

      <div className="absolute inset-0 flex items-end p-4 justify-center">
        <Badge variant="secondary" className="bg-white/60 py-1.5 text-slate-900 rounded-full">
          {colorData.name}
        </Badge>
      </div>

      <div id="controls" ref={controlsRef} className="absolute top-0 right-0 p-4 flex gap-2">
        {nonSettingsActions.map((action) => (
          <Button
            key={action.label}
            variant="secondary"
            size="icon"
            className="rounded-full bg-slate-900/80 hover:bg-slate-900 text-white transition-all duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:scale-[1.05]"
            title={action.label}
            onClick={action.handler}
          >
            <action.icon className="h-4 w-4" />
          </Button>
        ))}

        <Popover modal={false}>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full bg-slate-900/80 hover:bg-slate-900 text-white transition-all duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:scale-[1.05]"
              aria-label="More options"
            >
              <EllipsisVertical className="h-4 w-4" />
            </Button>
          </PopoverTrigger>

          <PopoverContent
            className="w-80 max-w-[90vw] p-4 bg-white shadow-lg rounded-lg"
            side={popoverSide}
            align={popoverAlign}
            sideOffset={popoverSideOffset}
            collisionPadding={10}
          >
            <div className="space-y-4">
              {isGradient && (
                <>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Direction</Label>
                    <Select value={options.direction} onValueChange={handleDirectionChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select direction" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="linear">Linear</SelectItem>
                        <SelectItem value="radial">Radial</SelectItem>
                        <SelectItem value="conic">Conic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {options.direction === 'linear' && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Angle: {options.angle}°</Label>
                      <Slider
                        value={[options.angle ?? 90]}
                        onValueChange={handleAngleChange}
                        min={0}
                        max={360}
                        step={1}
                      />
                    </div>
                  )}
                </>
              )}

              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Opacity: {Math.round((options.opacity ?? 1) * 100)}%
                </Label>
                <Slider
                  value={[options.opacity ?? 1]}
                  onValueChange={handleOpacityChange}
                  min={0}
                  max={1}
                  step={0.01}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">CSS Code</Label>
                <div className="relative">
                  <p className="p-6 bg-slate-100 rounded text-xs text-wrap font-mono">{cssCode}</p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                    onClick={copyCSS}
                    title="Copy CSS"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
