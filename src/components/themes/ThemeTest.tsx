'use client';

import { useAppSelector } from '@/hooks/useStore';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function ThemeTest() {
  const themeState = useAppSelector((state) => state.theme);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h4 className="font-medium mb-2">Current Theme</h4>
          <Badge variant="secondary" className="capitalize">
            {themeState.currentTheme}
          </Badge>
        </div>
        <div>
          <h4 className="font-medium mb-2">Font Family</h4>
          <Badge variant="secondary" className="capitalize">
            {themeState.fontFamily}
          </Badge>
        </div>
        <div>
          <h4 className="font-medium mb-2">Border Radius</h4>
          <Badge variant="secondary">{themeState.borderRadius}rem</Badge>
        </div>
        <div>
          <h4 className="font-medium mb-2">Border Width</h4>
          <Badge variant="secondary">{themeState.borderWidth}px</Badge>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="font-medium mb-2">Theme Preview</h4>
        <div className="space-y-2">
          <div className="p-3 rounded border bg-card">
            <p className="text-sm text-muted-foreground">Card Background</p>
          </div>
          <div className="p-3 rounded border bg-primary text-primary-foreground">
            <p className="text-sm">Primary Button</p>
          </div>
          <div className="p-3 rounded border bg-secondary text-secondary-foreground">
            <p className="text-sm">Secondary Button</p>
          </div>
          <div className="p-3 rounded border bg-muted text-muted-foreground">
            <p className="text-sm">Muted Background</p>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h4 className="font-medium mb-2">Font Preview</h4>
        <div className="space-y-2">
          <p className="text-lg">This text uses the current font family</p>
          <p className="text-sm text-muted-foreground">
            The quick brown fox jumps over the lazy dog
          </p>
        </div>
      </div>
    </div>
  );
}
