'use client';

import { Download } from 'lucide-react';
import { useState } from 'react';
import CodeBlock from '@/components/shared/CodeBlock';
import { Button } from '@/components/ui/button';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import {
  buildPatternCss,
  buildPatternSvg,
  buildTileSvg,
  CANVASES,
  type CanvasId,
  canRepeat,
  type PatternOptions,
} from '@/utils/pattern';
import { saveSvg } from '@/utils/saveSvg';

interface PatternExportProps {
  options: PatternOptions;
  canvas: CanvasId;
  onCanvasChange: (canvas: CanvasId) => void;
}

type Format = 'CSS' | 'SVG';

export default function PatternExport({ options, canvas, onCanvasChange }: PatternExportProps) {
  const [format, setFormat] = useState<Format>('CSS');
  const { width, height } = CANVASES[canvas];
  const svg = buildPatternSvg(options, CANVASES[canvas]);
  const isRepeating = canRepeat(options);

  const handleTile = () => {
    if (isRepeating) saveSvg(buildTileSvg(options), `${options.pattern}-tile`);
  };

  return (
    <section aria-labelledby="export-heading" className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
      <div>
        <h2 id="export-heading" className="text-heading">
          Export
        </h2>
        <p className="mt-1.5 text-body text-muted-foreground">
          Save the SVG, or copy the CSS straight into your hero section.
        </p>
        <span id="canvas-label" className="mt-6 mb-1.5 block text-label">
          File size
        </span>
        <SegmentedControl
          aria-labelledby="canvas-label"
          value={canvas}
          onValueChange={(value) => onCanvasChange(value as CanvasId)}
          className="w-full sm:w-auto"
        >
          {Object.entries(CANVASES).map(([value, { name }]) => (
            <SegmentedControlItem key={value} value={value}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <p className="mt-2 text-caption text-muted-foreground tabular-nums">
          {width} × {height} px. An SVG stays sharp at any size.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button onClick={() => saveSvg(svg, `${options.pattern}-${width}x${height}`)}>
            <Download className="nudge-down" />
            Download SVG
          </Button>
          <Button
            variant="outline"
            aria-describedby="tile-note"
            aria-disabled={!isRepeating}
            onClick={handleTile}
            className="aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            Download one tile
          </Button>
        </div>
        <p id="tile-note" className="mt-2 text-caption text-muted-foreground">
          {isRepeating
            ? 'One tile repeats without a seam and makes the smallest file.'
            : 'One tile needs a repeating pattern with no fade and no angle.'}
        </p>
      </div>
      <div className="min-w-0">
        <SegmentedControl
          aria-label="Code format"
          value={format}
          onValueChange={(value) => setFormat(value as Format)}
        >
          <SegmentedControlItem value="CSS">CSS</SegmentedControlItem>
          <SegmentedControlItem value="SVG">SVG</SegmentedControlItem>
        </SegmentedControl>
        <CodeBlock
          code={format === 'CSS' ? buildPatternCss(options, CANVASES[canvas]) : svg}
          label={format === 'CSS' ? 'CSS' : `${options.pattern}.svg`}
          className="mt-3"
        />
      </div>
    </section>
  );
}
