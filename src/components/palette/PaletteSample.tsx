import { contrast, inkOn } from '@/utils/palette';

const BAR_HEIGHTS = [46, 62, 54, 78, 70, 92, 84];
const HIGHEST = Math.max(...BAR_HEIGHTS);

const readable = (background: string, choices: string[]): string =>
  choices.find((color) => contrast(background, color) >= 4.5) ?? inkOn(background);

/** A small screen painted only with the palette, to judge how the colors work together. */
export default function PaletteSample({ colors, filter }: { colors: string[]; filter?: string }) {
  const [deep, strong, base, soft, pale] = colors;

  return (
    <section aria-labelledby="sample-heading">
      <h2 id="sample-heading" className="text-heading">
        In use
      </h2>
      <p className="mt-1.5 text-body text-muted-foreground">
        A sample screen, painted with only these five colors.
      </p>
      <div
        aria-hidden="true"
        className="swatch-edge mt-5 overflow-hidden rounded-xl"
        style={{ background: pale, color: readable(pale, [deep, strong, base]), filter }}
      >
        <div
          className="flex h-11 items-center justify-between px-5 text-label"
          style={{ background: deep, color: readable(deep, [pale, soft]) }}
        >
          Weekly report
          <span className="size-5 rounded-full" style={{ background: soft }} />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex h-32 items-end gap-2">
            {BAR_HEIGHTS.map((height) => (
              <span
                key={height}
                className="flex-1 rounded-t-sm"
                style={{ height: `${height}%`, background: height === HIGHEST ? strong : base }}
              />
            ))}
          </div>
          <p className="mt-5 text-subheading">Saturday was the busiest day</p>
          <div className="mt-4 flex gap-2 text-label">
            <span
              className="rounded-md px-3.5 py-2"
              style={{ background: base, color: readable(base, [pale, deep]) }}
            >
              See details
            </span>
            <span
              className="rounded-md px-3.5 py-2"
              style={{ background: soft, color: readable(soft, [deep, pale]) }}
            >
              Share
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
