import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import ColorPicker from '@/components/home/ColorPicker';
import PatternPanels from '@/components/home/PatternPanels';
import Story from '@/components/home/Story';
import { BlurFade } from '@/components/magicui/blur-fade';
import IntroWords from '@/components/motion/IntroWords';
import Reveal from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/config';
import solidColors from '@/constants/data/solid-colors.json';
import tints from '@/constants/data/tints.json';
import gradientColors from '@/constants/data/ui-gradients.json';
import { PATTERN_IDS } from '@/constants/patterns';
import { inkOn } from '@/utils/palette';
import { buildPreviewHref } from '@/utils/previewLink';
import { pageMetadata, siteSchema } from '@/utils/seo';
import { buildBackground, DEFAULT_OPTIONS } from '@/utils/swatch';

export const metadata: Metadata = pageMetadata({
  path: '/',
  title: siteConfig.title,
  description: siteConfig.description,
});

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
      <BlurFade className="max-w-xl">
        <h2 id={id} className="text-title">
          {title}
        </h2>
        <p className="mt-2.5 text-lead text-muted-foreground">{children}</p>
      </BlurFade>
      <BlurFade delay={0.1}>
        <Button asChild variant="outline">
          <Link href={href}>
            {link}
            <ArrowRight className="nudge-forward" />
          </Link>
        </Button>
      </BlurFade>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="page-container">
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: built from constants, no user input */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
      />
      <section className="grid items-center gap-10 pt-12 pb-20 md:pt-16 md:pb-28 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <h1 className="intro-words text-display">
            <IntroWords text="Color palettes, gradients and tints for your CSS" />
          </h1>
          <p className="intro-line mt-5 max-w-md text-lead text-muted-foreground">
            Pick a color from the chart. ColorSanity builds a palette around it, checks the
            contrast, and gives you the code.
          </p>
          <div className="reveal-items mt-8 flex flex-wrap gap-3 [--reveal-gap:90ms]">
            <Button asChild size="lg">
              <Link href="/color-palettes">Build a palette</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/collections">Browse collections</Link>
            </Button>
          </div>
        </div>
        <div className="reveal min-w-0">
          <ColorPicker />
        </div>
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
        <Reveal effect="items">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {featured.map((gradient, i) => (
              <li
                key={gradient.name}
                className={i === 0 || i === 5 ? 'col-span-2' : 'max-md:last:col-span-2'}
              >
                <Link
                  href={buildPreviewHref(gradient, DEFAULT_OPTIONS)}
                  prefetch={false}
                  className="group block rounded-lg"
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
        </Reveal>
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
        <Reveal effect="wipe">
          <div className="overflow-hidden rounded-xl">
            {FEATURED_FAMILIES.map((family) => (
              <Link key={family} href={`/tints#${family}`} className="flex -outline-offset-2">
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
        </Reveal>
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

      <Story />
    </div>
  );
}
