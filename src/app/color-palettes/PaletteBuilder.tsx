'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useReducer, useRef, useState } from 'react';
import Reveal from '@/components/motion/Reveal';
import ColorEditor from '@/components/palette/ColorEditor';
import ContrastTable from '@/components/palette/ContrastTable';
import ExportPanel from '@/components/palette/ExportPanel';
import PaletteColumns from '@/components/palette/PaletteColumns';
import PaletteSample from '@/components/palette/PaletteSample';
import PaletteToolbar from '@/components/palette/PaletteToolbar';
import VisionFilters, { type Vision, visionFilter } from '@/components/palette/VisionFilters';
import { Button } from '@/components/ui/button';
import { useCopy } from '@/hooks/useCopy';
import { notify } from '@/utils/notify';
import { BASE_INDEX, buildPaletteHref, parsePaletteParams } from '@/utils/palette';
import {
  type PaletteState,
  paletteReducer,
  rebasedOn,
  rebuilt,
  shuffled,
  startHistory,
  withColor,
  withLockToggled,
} from '@/utils/paletteHistory';
import { buildPreviewHref } from '@/utils/previewLink';
import { DEFAULT_OPTIONS } from '@/utils/swatch';

const URL_DELAY_MS = 250;

// Text fields have their own undo.
const isTextField = (target: EventTarget | null): boolean =>
  target instanceof HTMLInputElement && target.type !== 'color';

export default function PaletteBuilder() {
  const params = useSearchParams();
  const [history, dispatch] = useReducer(paletteReducer, params, (initial) =>
    startHistory(parsePaletteParams(initial)),
  );
  const [selected, setSelected] = useState(BASE_INDEX);
  const [isDragging, setIsDragging] = useState(false);
  const [vision, setVision] = useState<Vision>('none');
  const { copy } = useCopy();
  const palette = history.present;
  const base = palette.colors[BASE_INDEX];
  const href = buildPaletteHref(palette);
  const change = (next: PaletteState) => dispatch({ type: 'change', next });

  const address = `/color-palettes?${params}`;
  const knownAddress = useRef(address);

  // Keeps the address shareable. The wait stops a slider drag from flooding the browser.
  useEffect(() => {
    const timer = setTimeout(() => {
      knownAddress.current = href;
      window.history.replaceState(null, '', href);
    }, URL_DELAY_MS);
    return () => clearTimeout(timer);
  }, [href]);

  // An address this page did not write comes from a link or from the Back button.
  useEffect(() => {
    // On a slow device the router can report an address this page has already replaced.
    const isStale = params.toString() !== new URLSearchParams(window.location.search).toString();
    if (isStale || address === knownAddress.current) return;
    if (params.has('colors')) {
      knownAddress.current = address;
      dispatch({ type: 'change', next: startHistory(parsePaletteParams(params)).present });
      return;
    }
    // The menu link holds no palette, so the current one stays.
    knownAddress.current = href;
    window.history.replaceState(null, '', href);
  }, [address, href, params]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isUndoKey = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z';
      if (!isUndoKey || isTextField(event.target)) return;
      event.preventDefault();
      dispatch({ type: event.shiftKey ? 'redo' : 'undo' });
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleShuffle = () => {
    if (palette.locks.every(Boolean)) {
      notify('error', 'All five colors are locked', { description: 'Unlock one to shuffle.' });
      return;
    }
    change(shuffled(palette));
  };
  const handleUseAsBase = () => {
    change(rebasedOn(palette, palette.colors[selected]));
    setSelected(BASE_INDEX);
  };
  const gradientHref = buildPreviewHref(
    { name: 'Palette gradient', colors: palette.colors.slice(1, 4) },
    DEFAULT_OPTIONS,
  );

  return (
    <div className="space-y-14">
      <VisionFilters />
      <div className="reveal-items">
        <PaletteToolbar
          harmony={palette.harmony}
          vision={vision}
          canUndo={history.past.length > 0}
          canRedo={history.future.length > 0}
          onShuffle={handleShuffle}
          onHarmonyChange={(harmony) => change(rebuilt(palette, base, harmony))}
          onVisionChange={setVision}
          onUndo={() => dispatch({ type: 'undo' })}
          onRedo={() => dispatch({ type: 'redo' })}
          onCopyLink={() => copy(`${window.location.origin}${href}`, 'a link to this palette')}
        />
        <div className="grid items-start gap-5 lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0">
            <div style={{ filter: visionFilter(vision) }}>
              <PaletteColumns
                palette={palette}
                selected={selected}
                isDragging={isDragging}
                onSelect={setSelected}
                onToggleLock={(i) => change(withLockToggled(palette, i))}
                onCopy={(hex) => copy(hex, hex)}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <p className="text-label font-normal text-muted-foreground">
                Select a color to edit it. Lock the ones to keep when you shuffle.
              </p>
              <Button asChild variant="link" className="h-8 px-0">
                <Link
                  href={gradientHref}
                  onClick={() => window.history.replaceState(null, '', href)}
                >
                  Make a gradient from these
                </Link>
              </Button>
            </div>
          </div>
          <ColorEditor
            key={selected}
            index={selected}
            color={palette.colors[selected]}
            onDrag={(hex) => {
              setIsDragging(true);
              dispatch({ type: 'drag', next: withColor(palette, selected, hex) });
            }}
            onDrop={() => {
              setIsDragging(false);
              dispatch({ type: 'drop' });
            }}
            onChange={(hex) => change(withColor(palette, selected, hex))}
            onUseAsBase={handleUseAsBase}
          />
        </div>
      </div>
      <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
        <Reveal>
          <div className="min-w-0">
            <PaletteSample colors={palette.colors} filter={visionFilter(vision)} />
          </div>
        </Reveal>
        <Reveal>
          <div className="min-w-0">
            <ExportPanel colors={palette.colors} />
          </div>
        </Reveal>
      </div>
      <Reveal>
        <div>
          <ContrastTable colors={palette.colors} />
        </div>
      </Reveal>
    </div>
  );
}
