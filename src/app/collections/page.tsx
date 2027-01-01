import type { Metadata } from 'next';
import { Suspense } from 'react';
import CollectionSkeleton from '@/components/customs/CollectionSkeleton';
import PageGuide from '@/components/shared/PageGuide';
import PageHeader from '@/components/shared/PageHeader';
import solidColors from '@/constants/data/solid-colors.json';
import gradientColors from '@/constants/data/ui-gradients.json';
import { pageMetadata } from '@/utils/seo';
import CollectionsContent from './CollectionsContent';

export const metadata: Metadata = pageMetadata({
  path: '/collections',
  title: 'CSS gradients and solid colors to copy | ColorSanity',
  description:
    'Browse named CSS gradients and solid colors. Set a linear, radial or conic gradient, change the angle and opacity, then copy the CSS or save a PNG.',
});

export default function CollectionsPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Gradients and colors"
        description="Named gradients and solid colors. Open one to adjust it, or copy its CSS from the card."
      />
      <Suspense fallback={<CollectionSkeleton />}>
        <CollectionsContent />
      </Suspense>
      <PageGuide
        title="Using the gradients and colors"
        topics={[
          {
            title: `${gradientColors.length} gradients, ${solidColors.length} solid colors`,
            text: 'Each one has a name, so you can search for it. Shuffle the order when you want to find something new.',
          },
          {
            title: 'Linear, radial and conic gradients',
            text: 'Open a gradient to change its type, angle and opacity. The CSS updates as you go, ready to copy.',
          },
          {
            title: 'CSS or an image',
            text: 'Copy one line of CSS, or download the gradient as a PNG for a slide, a banner or a design file.',
          },
          {
            title: 'Make your own',
            text: 'To blend your own colors, build a palette first and turn it into a gradient in the',
            link: { name: 'color palette generator', href: '/color-palettes' },
          },
        ]}
      />
    </div>
  );
}
