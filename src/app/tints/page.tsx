import type { Metadata } from 'next';
import PageGuide from '@/components/shared/PageGuide';
import PageHeader from '@/components/shared/PageHeader';
import { pageMetadata } from '@/utils/seo';
import TintsContent from './TintsContent';

export const metadata: Metadata = pageMetadata({
  path: '/tints',
  title: 'Color tints and shades in HEX, RGB and OKLCH | ColorSanity',
  description:
    'Tints and shades of 14 colors, from slate to purple, each in 11 steps from light to dark. Copy any step as a HEX, RGB, HSL or OKLCH value.',
});

export default function TintsPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Tints and shades"
        description="Each family runs from light to dark in 11 steps. Select a step to copy its value."
      />
      <TintsContent />
      <PageGuide
        title="Choosing a tint or a shade"
        topics={[
          {
            title: 'What tints and shades are',
            text: 'A tint is a lighter version of a color, and a shade is a darker one. Here, low numbers are tints and high numbers are shades. Step 500 is in the middle.',
          },
          {
            title: 'Where to use them',
            text: 'Light steps suit backgrounds, middle steps suit buttons and icons, and dark steps suit text. Check the contrast of text with the',
            link: { name: 'color palette generator', href: '/color-palettes' },
          },
        ]}
      />
    </div>
  );
}
