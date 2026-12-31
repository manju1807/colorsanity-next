'use client';

import { RadioGroup } from '@/components/ui/radio-group';
import { THEME_PRESETS } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setTheme } from '@/store/slices/themeSlice';
import type { PresetTheme } from '@/types/theme';
import { capitalize } from '@/utils/capitalize';
import OptionCard from './OptionCard';

const presets = Object.keys(THEME_PRESETS) as PresetTheme[];

export default function ThemeSelector() {
  const dispatch = useAppDispatch();
  const { currentTheme, colorScheme } = useAppSelector((state) => state.theme);
  const { radius: _radius, ...colors } = THEME_PRESETS[currentTheme][colorScheme];

  return (
    <div className="space-y-8">
      <section>
        <h3 id="theme-presets" className="mb-3 text-label">
          Preset
        </h3>
        <RadioGroup
          aria-labelledby="theme-presets"
          value={currentTheme}
          onValueChange={(value) => dispatch(setTheme(value as PresetTheme))}
          className="grid grid-cols-2 gap-2"
        >
          {presets.map((name) => (
            <OptionCard key={name} value={name}>
              <span
                aria-hidden="true"
                className="swatch-edge size-4 shrink-0 rounded-full"
                style={{ background: THEME_PRESETS[name][colorScheme].primary }}
              />
              {capitalize(name)}
            </OptionCard>
          ))}
        </RadioGroup>
      </section>
      <section>
        <h3 className="text-label">Colors in this preset</h3>
        <ul className="mt-3 grid grid-cols-2 gap-x-4">
          {Object.entries(colors).map(([name, value]) => (
            <li key={name} className="flex h-8 min-w-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                className="swatch-edge size-5 shrink-0 rounded-sm"
                style={{ background: value }}
              />
              <span className="truncate font-mono text-[0.6875rem]" title={`--${name}`}>
                {name}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
