'use client';

import { Lock, LockOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { capitalize } from '@/utils/capitalize';
import { inkOn, ROLES } from '@/utils/palette';
import type { PaletteState } from '@/utils/paletteHistory';

interface PaletteColumnsProps {
  palette: PaletteState;
  selected: number;
  onSelect: (index: number) => void;
  onToggleLock: (index: number) => void;
  onCopy: (hex: string) => void;
}

const CONTROL =
  'relative rounded-sm transition-colors duration-150 hover:bg-current/12 focus-visible:outline-current focus-visible:outline-offset-0';

export default function PaletteColumns({
  palette,
  selected,
  onSelect,
  onToggleLock,
  onCopy,
}: PaletteColumnsProps) {
  return (
    <ul className="flex flex-col overflow-hidden rounded-xl sm:h-[22.5rem] sm:flex-row">
      {palette.colors.map((color, i) => {
        const role = capitalize(ROLES[i]);
        const isLocked = palette.locks[i];
        const LockIcon = isLocked ? Lock : LockOpen;
        return (
          <li
            key={role}
            className="swatch-edge relative flex h-16 min-w-0 items-center justify-between px-4 sm:h-auto sm:flex-1 sm:flex-col sm:items-stretch sm:px-3 sm:py-3 lg:p-4"
            style={{ background: color, color: inkOn(color) }}
          >
            <button
              type="button"
              aria-label={`Edit ${role}`}
              aria-pressed={i === selected}
              onClick={() => onSelect(i)}
              className="absolute inset-0 focus-visible:-outline-offset-4 focus-visible:outline-current"
            />
            <div className="pointer-events-none flex items-center gap-1 sm:justify-between">
              <span
                className={cn(
                  'text-label',
                  i === selected && 'underline decoration-2 underline-offset-[6px]',
                )}
              >
                {role}
              </span>
              <button
                type="button"
                aria-label={`Lock ${role}`}
                aria-pressed={isLocked}
                onClick={() => onToggleLock(i)}
                className={cn(
                  CONTROL,
                  'pointer-events-auto grid size-8 place-items-center sm:-mr-1.5',
                )}
              >
                <LockIcon className={cn('size-4', !isLocked && 'opacity-65')} />
              </button>
            </div>
            <button
              type="button"
              aria-label={`Copy ${color}`}
              onClick={() => onCopy(color)}
              className={cn(
                CONTROL,
                'h-8 px-1.5 font-mono text-label font-normal sm:-ml-1.5 sm:self-start',
              )}
            >
              {color}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
