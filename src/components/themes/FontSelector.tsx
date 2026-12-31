'use client';

import { useState, useEffect } from 'react';
import { FONT_FAMILIES } from '@/constants/fonts';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setFontFamily } from '@/store/slices/themeSlice';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import clsx from 'clsx';

const FONT_DISPLAY_NAMES = {
  manrope: 'Manrope',
  inter: 'Inter',
  roboto: 'Roboto',
  openSans: 'Open Sans',
  lato: 'Lato',
  montserrat: 'Montserrat',
  poppins: 'Poppins',
} as const;

export default function FontSelector() {
  const dispatch = useAppDispatch();
  const currentFont = useAppSelector((state) => state.theme.fontFamily);
  const [isApplying, setIsApplying] = useState(false);

  const handleFontChange = (fontKey: keyof typeof FONT_FAMILIES) => {
    setIsApplying(true);
    document.documentElement.style.setProperty('--font-family', FONT_FAMILIES[fontKey]);
    dispatch(setFontFamily(fontKey));
    setTimeout(() => setIsApplying(false), 300);
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--font-family', FONT_FAMILIES[currentFont]);
  }, [currentFont]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label>Font Family</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.entries(FONT_FAMILIES).map(([key, font]) => (
            <button
              type="button"
              key={key}
              disabled={isApplying}
              onClick={() => handleFontChange(key as keyof typeof FONT_FAMILIES)}
              className={clsx(
                'border rounded-lg p-2 transition-all duration-200 flex items-center justify-center text-sm h-12 w-full min-w-[6rem] max-w-full text-center truncate',
                currentFont === key
                  ? 'border-primary bg-primary/10 text-primary font-semibold'
                  : 'border-muted bg-background hover:bg-muted/50',
              )}
              style={{ fontFamily: font }}
            >
              {FONT_DISPLAY_NAMES[key as keyof typeof FONT_DISPLAY_NAMES]}
            </button>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-2xl font-semibold" style={{ fontFamily: FONT_FAMILIES[currentFont] }}>
            The quick brown fox jumps over the lazy dog
          </p>
          <p className="text-sm text-muted-foreground">
            Font: {FONT_DISPLAY_NAMES[currentFont as keyof typeof FONT_DISPLAY_NAMES]}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
