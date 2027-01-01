import CardSkeleton from './CardSkeleton';

export const CARD_GRID =
  'grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4';

const KEYS = Array.from({ length: 16 }, (_, n) => `skeleton-${n}`);

/** Stands in for the toolbar and the first page of cards until the browser takes over. */
export default function CollectionSkeleton() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading colors</span>
      <div className="mb-6 h-[5.5rem] md:h-10" />
      <div className={CARD_GRID}>
        {KEYS.map((key) => (
          <CardSkeleton key={key} />
        ))}
      </div>
    </div>
  );
}
