import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageGuide from '@/components/shared/PageGuide';
import PageHeader from '@/components/shared/PageHeader';
import { pageMetadata } from '@/utils/seo';
import PaletteBuilder from './PaletteBuilder';

export const metadata: Metadata = pageMetadata({
  path: '/color-palettes',
  title: 'Color palette generator with contrast checks | ColorSanity',
  description:
    'Free color palette generator. Pick one base color, get five that match, check WCAG contrast, preview color blindness, and export CSS or Tailwind.',
});

export default function ColorPalettesPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Color palette generator"
        description="Build five matching colors from one base, check their contrast, and export the code."
      />
      <Suspense fallback={<div className="min-h-screen" />}>
        <PaletteBuilder />
      </Suspense>
      <PageGuide
        title="How the palette generator works"
        topics={[
          {
            title: 'Five colors from one base',
            text: 'Your base color stays as you picked it. Around it, the generator adds a deep, a strong, a soft and a pale color. It works in OKLCH, which keeps steps in lightness even to the eye.',
          },
          {
            title: 'Five color harmonies',
            text: 'Choose analogous, complementary, split, triad or monochrome. Each one turns the hue of your base by a set angle, so the colors belong together.',
          },
          {
            title: 'WCAG contrast and color blindness',
            text: 'Every pair gets a contrast ratio and a grade: AAA, AA, large text only, or fail. You can also see the palette with protanopia, deuteranopia or tritanopia.',
          },
          {
            title: 'CSS, Tailwind, SCSS or JSON',
            text: 'Copy the palette as CSS variables, a Tailwind theme, SCSS variables or JSON, or save it as a file. For more steps of one color, see the',
            link: { name: 'tints and shades', href: '/tints' },
          },
        ]}
      />
    </div>
  );
}
