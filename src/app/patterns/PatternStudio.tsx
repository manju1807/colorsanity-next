'use client';

import { Link2, Shuffle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useCallback, useDeferredValue, useEffect, useRef, useState } from 'react';
import Reveal from '@/components/motion/Reveal';
import PatternControls from '@/components/patterns/PatternControls';
import PatternExport from '@/components/patterns/PatternExport';
import PatternGallery from '@/components/patterns/PatternGallery';
import { Button } from '@/components/ui/button';
import { PATTERNS, type PatternId } from '@/constants/patterns';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/lib/utils';
import { inkOn } from '@/utils/palette';
import {
  buildPatternHref,
  buildPatternSvg,
  CANVASES,
  type CanvasId,
  type PatternOptions,
  parsePatternParams,
  shufflePattern,
  toCssUrl,
} from '@/utils/pattern';

const URL_DELAY_MS = 250;

export default function PatternStudio() {
  const params = useSearchParams();
  const [options, setOptions] = useState(() => parsePatternParams(params));
  const [canvas, setCanvas] = useState<CanvasId>('hero');
  const { copy } = useCopy();
  // The thumbnails and the code may lag behind a drag. The large preview may not.
  const settled = useDeferredValue(options);
  const href = buildPatternHref(options);

  const change = (next: Partial<PatternOptions>) =>
    setOptions((current) => ({ ...current, ...next }));
  const select = useCallback(
    (pattern: PatternId) => setOptions((current) => ({ ...current, pattern })),
    [],
  );

  // A link in the menu can open this page again with another address. Our own changes are skipped.
  const query = params.toString();
  const knownQuery = useRef(query);
  useEffect(() => {
    if (query === knownQuery.current) return;
    knownQuery.current = query;
    setOptions(parsePatternParams(new URLSearchParams(query)));
  }, [query]);

  // Keeps the address shareable. The wait stops a slider drag from flooding the browser.
  useEffect(() => {
    const timer = setTimeout(() => {
      knownQuery.current = href.split('?')[1];
      window.history.replaceState(null, '', href);
    }, URL_DELAY_MS);
    return () => clearTimeout(timer);
  }, [href]);

  return (
    <div className="space-y-14">
      <div className="reveal-items">
        <div className="flex flex-wrap items-center gap-2 pb-4">
          <Button onClick={() => setOptions(shufflePattern)}>
            <Shuffle className="turn-on-press" />
            Shuffle
          </Button>
          <Button
            variant="outline"
            className="ml-auto"
            onClick={() => copy(`${window.location.origin}${href}`, 'a link to this pattern')}
          >
            <Link2 />
            Copy link
          </Button>
        </div>
        <div className="grid gap-5 lg:min-h-[40rem] lg:grid-cols-[1fr_20rem]">
          <div
            className={cn(
              'relative grid h-80 place-items-center overflow-hidden rounded-xl sm:h-[26rem] lg:h-auto',
              options.isTransparent && 'border',
            )}
            style={
              options.isTransparent
                ? undefined
                : { background: options.background, color: inkOn(options.background) }
            }
          >
            {/* A new key fades each pattern in. A slider keeps the element, so it answers at once. */}
            <div
              key={options.pattern}
              role="img"
              aria-label={`${PATTERNS[options.pattern].name} pattern`}
              data-testid="pattern-preview"
              className="absolute inset-0 animate-page bg-cover bg-center"
              style={{ backgroundImage: toCssUrl(buildPatternSvg(options, CANVASES[canvas])) }}
            />
            <div className="reveal-items pointer-events-none relative max-w-md px-6 text-center">
              <p className="text-title">Your headline goes here</p>
              <p className="mt-3 text-lead">
                Check that the text stays easy to read on the pattern.
              </p>
            </div>
          </div>
          <PatternControls options={options} onChange={change} />
        </div>
      </div>
      <PatternGallery
        selected={options.pattern}
        ink={settled.ink}
        background={settled.background}
        onSelect={select}
      />
      <Reveal>
        <div>
          <PatternExport options={settled} canvas={canvas} onCanvasChange={setCanvas} />
        </div>
      </Reveal>
    </div>
  );
}
