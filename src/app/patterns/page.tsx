import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageGuide from '@/components/shared/PageGuide';
import PageHeader from '@/components/shared/PageHeader';
import { PATTERN_IDS, PATTERNS } from '@/constants/patterns';
import { pageMetadata } from '@/utils/seo';
import PatternStudio from './PatternStudio';

export const metadata: Metadata = pageMetadata({
  path: '/patterns',
  title: 'SVG background patterns for hero sections | ColorSanity',
  description:
    'Free SVG background patterns for hero sections. Pick a pattern, set the colors, size and fade, then download the SVG or copy the CSS.',
});

export default function PatternsPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="SVG hero patterns"
        description="SVG backgrounds for hero sections. Set the colors and fade, then save the file or copy the CSS."
      />
      <Suspense fallback={<div className="min-h-screen" />}>
        <PatternStudio />
      </Suspense>
      <PageGuide
        title="About the patterns"
        topics={[
          {
            title: `${PATTERN_IDS.length} patterns`,
            text: `${PATTERN_IDS.map((id) => PATTERNS[id].name).join(', ')}.`,
          },
          {
            title: 'Room for your headline',
            text: 'Fade the pattern out in the middle, at the edges or at the bottom, so the text on top stays easy to read.',
          },
          {
            title: 'SVG or CSS',
            text: 'Download an SVG that stays sharp at any size, or copy CSS that holds the whole pattern and needs no image file.',
          },
          {
            title: 'Colors that match',
            text: 'Set the line and background colors, or make the background transparent. To find colors that match, use the',
            link: { name: 'color palette generator', href: '/color-palettes' },
          },
        ]}
      />
    </div>
  );
}
