import Link from 'next/link';
import Reveal from '@/components/motion/Reveal';
import { PATTERNS, type PatternId } from '@/constants/patterns';
import { inkOn } from '@/utils/palette';
import { buildPatternHref, buildPatternSvg, DEFAULT_PATTERN, toCssUrl } from '@/utils/pattern';

const PANEL = { width: 420, height: 380 };

const panels: { pattern: PatternId; background: string; ink: string }[] = [
  { pattern: 'contours', background: '#0b3b44', ink: '#5eead4' },
  { pattern: 'scales', background: '#ffedd5', ink: '#ea580c' },
  { pattern: 'cubes', background: '#1e1b4b', ink: '#a5b4fc' },
  { pattern: 'mosaic', background: '#fef9c3', ink: '#ca8a04' },
];

/** Four patterns side by side, each a link that opens it ready to edit. */
export default function PatternPanels() {
  return (
    <Reveal effect="items">
      <ul className="grid grid-cols-2 overflow-hidden rounded-xl md:grid-cols-4">
        {panels.map((panel) => {
          const options = { ...DEFAULT_PATTERN, ...panel, fade: 'none' } as const;
          return (
            <li key={panel.pattern}>
              <Link
                href={buildPatternHref(options)}
                prefetch={false}
                className="relative flex h-44 items-end overflow-hidden p-3 -outline-offset-2 md:h-80 md:p-4"
                style={{ background: panel.background, color: inkOn(panel.background) }}
              >
                <span
                  className="swatch-zoom absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: toCssUrl(buildPatternSvg(options, PANEL)) }}
                />
                <span
                  className="relative rounded-sm px-2 py-1 text-label"
                  style={{ background: panel.background }}
                >
                  {PATTERNS[panel.pattern].name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Reveal>
  );
}
