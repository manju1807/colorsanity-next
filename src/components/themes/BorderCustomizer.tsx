// src/components/themes/BorderCustomizer.tsx
'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setBorderRadius, setBorderWidth } from '@/store/slices/themeSlice';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export default function BorderCustomizer() {
  const dispatch = useAppDispatch();
  const { borderRadius, borderWidth } = useAppSelector((state) => state.theme);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-medium text-sm">Border Radius</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <Slider
              value={[borderRadius * 16]}
              onValueChange={([value]) => dispatch(setBorderRadius(value / 16))}
              min={0}
              max={24}
              step={1}
              className="flex-1 [&_[role=slider]]:transition-all"
              aria-label="Border radius slider"
            />
            <span className="text-sm w-16 text-center font-mono">{borderRadius}rem</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Adjusts corner rounding for buttons, cards, etc.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-medium text-sm">Border Width</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <Slider
              value={[borderWidth]}
              onValueChange={([value]) => dispatch(setBorderWidth(value))}
              min={0}
              max={4}
              step={1}
              className="flex-1 [&_[role=slider]]:transition-all"
              aria-label="Border width slider"
            />
            <span className="text-sm w-16 text-center font-mono">{borderWidth}px</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Controls stroke thickness for bordered elements.
          </p>
        </div>
      </div>

      <Separator className="my-4" />

      <div>
        <h3 className="font-medium mb-3 text-sm">Preview</h3>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Live Border Preview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div
              className="relative aspect-video bg-muted border"
              style={{
                borderRadius: `${borderRadius}rem`,
                borderWidth: `${borderWidth}px`,
                borderStyle: 'solid',
              }}
            >
              <div
                className="absolute inset-4 border bg-popover"
                style={{
                  borderRadius: `${borderRadius}rem`,
                  borderWidth: `${borderWidth}px`,
                  borderStyle: 'solid',
                }}
              />
            </div>
            <div className="grid gap-2">
              <div
                className="p-4 bg-muted border"
                style={{
                  borderRadius: `${borderRadius}rem`,
                  borderWidth: `${borderWidth}px`,
                  borderStyle: 'solid',
                }}
              />
              <div
                className="p-4 bg-muted border"
                style={{
                  borderRadius: `${borderRadius}rem`,
                  borderWidth: `${borderWidth}px`,
                  borderStyle: 'solid',
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
