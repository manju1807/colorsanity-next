'use client';

import { RadioGroup } from '@/components/ui/radio-group';
import { FONT_FAMILIES, type FontFamily } from '@/constants/fonts';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setFontFamily } from '@/store/slices/themeSlice';
import OptionCard from './OptionCard';

const FONT_DISPLAY_NAMES: Record<FontFamily, string> = {
  inter: 'Inter',
  manrope: 'Manrope',
  roboto: 'Roboto',
  openSans: 'Open Sans',
  lato: 'Lato',
  montserrat: 'Montserrat',
  poppins: 'Poppins',
};

export default function FontSelector() {
  const dispatch = useAppDispatch();
  const currentFont = useAppSelector((state) => state.theme.fontFamily);

  return (
    <div className="space-y-8">
      <section>
        <h3 id="theme-fonts" className="mb-3 text-label">
          Font family
        </h3>
        <RadioGroup
          aria-labelledby="theme-fonts"
          value={currentFont}
          onValueChange={(value) => dispatch(setFontFamily(value as FontFamily))}
          className="grid grid-cols-2 gap-2"
        >
          {Object.entries(FONT_FAMILIES).map(([key, family]) => (
            <OptionCard key={key} value={key} style={{ fontFamily: family }}>
              {FONT_DISPLAY_NAMES[key as FontFamily]}
            </OptionCard>
          ))}
        </RadioGroup>
      </section>
      <section>
        <h3 className="mb-3 text-label">Preview</h3>
        <div className="rounded-lg border bg-card p-5">
          <p className="text-heading">The quick brown fox jumps over the lazy dog</p>
          <p className="mt-2 text-body text-muted-foreground">
            {FONT_DISPLAY_NAMES[currentFont]}, 0123456789
          </p>
        </div>
      </section>
    </div>
  );
}
