'use client';

import { ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import SwatchControls from '@/components/customs/SwatchControls';
import CodeBlock from '@/components/shared/CodeBlock';
import CopyIcon from '@/components/shared/CopyIcon';
import StatusPage from '@/components/shared/StatusPage';
import { Button } from '@/components/ui/button';
import { useCopy } from '@/hooks/useCopy';
import { downloadSwatch } from '@/utils/downloadSwatch';
import { buildPreviewHref } from '@/utils/previewLink';
import { type PreviewSwatch, parsePreviewSwatch } from '@/utils/previewParams';
import { buildBackground, buildCss, colorsOf, isGradient } from '@/utils/swatch';

const URL_DELAY_MS = 250;

function PreviewEditor({ data, options: initialOptions }: PreviewSwatch) {
  const [options, setOptions] = useState(initialOptions);
  const { copied, copy } = useCopy();

  // Keeps the address shareable. The wait stops a slider drag from flooding the browser history.
  useEffect(() => {
    const timer = setTimeout(
      () => window.history.replaceState(null, '', buildPreviewHref(data, options)),
      URL_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [data, options]);

  return (
    <div className="reveal-items page-container pt-6 pb-20 md:pt-8">
      <Button asChild variant="ghost" size="sm" className="-ml-3">
        <Link href={`/collections?tab=${isGradient(data) ? 'gradient-colors' : 'solid-colors'}`}>
          <ArrowLeft className="nudge-back" />
          Back to collections
        </Link>
      </Button>
      <div className="mt-3 mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-title">{data.name}</h1>
        <Button variant="outline" onClick={() => downloadSwatch(data, options)}>
          <Download className="nudge-down" />
          Download PNG
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:gap-8">
        <div className="checkerboard h-72 overflow-hidden rounded-xl sm:h-96 lg:h-[36rem]">
          <div
            data-testid="preview-swatch"
            className="swatch-edge size-full rounded-xl"
            style={{ background: buildBackground(data, options) }}
          />
        </div>
        <div className="space-y-8">
          <section aria-labelledby="adjust-heading">
            <h2 id="adjust-heading" className="mb-4 text-subheading">
              Adjust
            </h2>
            <SwatchControls options={options} onChange={setOptions} isGradient={isGradient(data)} />
          </section>
          <section aria-labelledby="colors-heading">
            <h2 id="colors-heading" className="mb-2 text-subheading">
              {isGradient(data) ? 'Colors' : 'Color'}
            </h2>
            <ul className="divide-y border-y">
              {colorsOf(data).map((color, i) => {
                const hex = color.toLowerCase();
                return (
                  // biome-ignore lint/suspicious/noArrayIndexKey: a gradient may repeat a color, and its order never changes
                  <li key={`${color}-${i}`} className="flex h-11 items-center gap-3">
                    <span className="swatch-edge size-5 rounded-sm" style={{ background: color }} />
                    <span className="tabular-nums text-label font-normal">{hex}</span>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="ml-auto"
                      aria-label={`Copy ${hex}`}
                      onClick={() => copy(hex, hex)}
                    >
                      <CopyIcon isCopied={copied === hex} />
                    </Button>
                  </li>
                );
              })}
            </ul>
          </section>
          <CodeBlock code={buildCss(data, options)} label="CSS" />
        </div>
      </div>
    </div>
  );
}

export default function PreviewContent() {
  const swatch = parsePreviewSwatch(useSearchParams());

  if (!swatch) {
    return (
      <StatusPage
        title="Nothing to preview"
        message="Pick a color or gradient from the collections to see it here."
      >
        <Button asChild>
          <Link href="/collections">Browse collections</Link>
        </Button>
      </StatusPage>
    );
  }
  // A different color starts the editor again; a changed option does not.
  const key = `${swatch.data.name}-${colorsOf(swatch.data).join()}`;
  return <PreviewEditor key={key} {...swatch} />;
}
