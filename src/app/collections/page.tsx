import type { Metadata } from 'next';
import { Suspense } from 'react';
import CollectionSkeleton from '@/components/customs/CollectionSkeleton';
import PageHeader from '@/components/shared/PageHeader';
import CollectionsContent from './CollectionsContent';

export const metadata: Metadata = {
  title: 'Gradient and color collections | ColorSanity',
  description: 'Browse named gradients and solid colors, adjust them, and copy the CSS.',
  alternates: { canonical: '/collections' },
};

export default function CollectionsPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Collections"
        description="Named gradients and solid colors. Open one to adjust it, or copy its CSS from the card."
      />
      <Suspense fallback={<CollectionSkeleton />}>
        <CollectionsContent />
      </Suspense>
    </div>
  );
}
