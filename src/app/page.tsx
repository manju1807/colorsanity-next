import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import profilePhoto from '@/assets/manjunath-r.webp';
import ColorPicker from '@/components/home/ColorPicker';
import PatternPanels from '@/components/home/PatternPanels';
import { Button } from '@/components/ui/button';
import solidColors from '@/constants/data/solid-colors.json';
import tints from '@/constants/data/tints.json';
import gradientColors from '@/constants/data/ui-gradients.json';
import { PATTERN_IDS } from '@/constants/patterns';
import { inkOn } from '@/utils/palette';
import { buildPreviewHref } from '@/utils/previewLink';
import { buildBackground, DEFAULT_OPTIONS } from '@/utils/swatch';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const FEATURED_GRADIENTS = [
  'Coral Reef',
  'Amethyst Dream',
  'Blue Lagoon',
  'Citrus Dream',
  'Arctic Storm',
  'Crystal Forest',
];
const FEATURED_FAMILIES = ['blue', 'green', 'orange'] as const;

const featured = FEATURED_GRADIENTS.flatMap(
  (name) => gradientColors.find((gradient) => gradient.name === name) ?? [],
);

type SectionIntroProps = {
  id: string;
  title: string;
  href: string;
  link: string;
  children: ReactNode;
};

function SectionIntro({ id, title, href, link, children }: SectionIntroProps) {
  return (
    <div className="flex flex-col items-start gap-4 pb-8 md:flex-row md:items-end md:justify-between">
      <div className="max-w-xl">
        <h2 id={id} className="text-title">
          {title}
        </h2>
        <p className="mt-2.5 text-lead text-muted-foreground">{children}</p>
      </div>
      <Button asChild variant="outline">
        <Link href={href}>
          {link}
          <ArrowRight className="nudge-forward" />
        </Link>
      </Button>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="page-container">
      <section className="grid items-center gap-10 pt-12 pb-20 md:pt-16 md:pb-28 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <h1 className="text-display">Color palettes, gradients and tints for your CSS</h1>
          <p className="mt-5 max-w-md text-lead text-muted-foreground">
            Pick a color from the chart. ColorSanity builds a palette around it, checks the
            contrast, and gives you the code.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/color-palettes">Build a palette</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/collections">Browse collections</Link>
            </Button>
          </div>
        </div>
        <ColorPicker />
      </section>

      <section aria-labelledby="collections-title" className="below-fold border-t py-16 md:py-24">
        <SectionIntro
          id="collections-title"
          title="Start from a collection"
          href="/collections"
          link="All collections"
        >
          {gradientColors.length} named gradients and {solidColors.length} solid colors. Adjust the
          type, angle and opacity, then copy the CSS or save an image.
        </SectionIntro>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {featured.map((gradient, i) => (
            <li
              key={gradient.name}
              className={i === 0 || i === 5 ? 'col-span-2' : 'max-md:last:col-span-2'}
            >
              <Link
                href={buildPreviewHref(gradient, DEFAULT_OPTIONS)}
                prefetch={false}
                className="reveal-rise group block rounded-lg"
              >
                <span className="block h-36 overflow-hidden rounded-lg md:h-52">
                  <span
                    className="swatch-zoom swatch-edge block size-full rounded-lg"
                    style={{ background: buildBackground(gradient, DEFAULT_OPTIONS) }}
                  />
                </span>
                <span className="mt-2.5 block text-label text-muted-foreground transition-colors group-hover:text-foreground">
                  {gradient.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tints-title" className="below-fold border-t py-16 md:py-24">
        <SectionIntro
          id="tints-title"
          title="Every step from light to dark"
          href="/tints"
          link="All tints"
        >
          {Object.keys(tints).length} color families in 11 steps each. Copy any step as HEX, RGB,
          HSL or OKLCH.
        </SectionIntro>
        <div className="overflow-hidden rounded-xl">
          {FEATURED_FAMILIES.map((family) => (
            <Link
              key={family}
              href={`/tints#${family}`}
              className="reveal-wipe flex -outline-offset-2"
            >
              <span className="sr-only">{family} tints</span>
              {Object.entries(tints[family]).map(([shade, { hex }]) => (
                <span
                  key={shade}
                  className="flex h-16 min-w-0 flex-1 items-end p-1.5 text-caption md:h-24 md:p-3"
                  style={{ background: hex, color: inkOn(hex) }}
                >
                  <span aria-hidden="true" className="max-md:hidden">
                    {shade}
                  </span>
                </span>
              ))}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="patterns-title" className="below-fold border-t py-16 md:py-24">
        <SectionIntro
          id="patterns-title"
          title="A background for your hero"
          href="/patterns"
          link="All patterns"
        >
          {PATTERN_IDS.length} SVG patterns in the colors you choose. Fade them behind your
          headline, then download the file or copy the CSS.
        </SectionIntro>
        <PatternPanels />
      </section>

      <section
        aria-labelledby="story-title"
        className="grid items-center gap-8 border-t py-16 md:grid-cols-[15rem_1fr] md:gap-14 md:py-24"
      >
        <Image
          src={profilePhoto}
          alt="Manjunath R"
          width={240}
          height={240}
          className="size-40 rounded-xl object-cover md:size-60"
        />
        <div className="max-w-2xl">
          <h2 id="story-title" className="text-title">
            Why I made ColorSanity
          </h2>
          <div className="mt-4 space-y-4 text-lead text-muted-foreground">
            <p>
              For years, I struggled to craft visually appealing designs for projects, brands, and
              interfaces. It often required advanced design skills or countless hours of trial and
              error.
            </p>
            <p>
              That's why I created ColorSanity. My goal is to empower everyone to create
              professional-quality designs effortlessly, without needing prior design experience.
            </p>
          </div>
          <p className="mt-5 text-body">
            <span className="font-semibold">Manjunath R</span>
            <span className="text-muted-foreground">, creator and developer</span>
          </p>
        </div>
      </section>
    </div>
  );
}
