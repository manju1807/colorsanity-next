import { Skeleton } from '@/components/ui/skeleton';

/** Same outline as ColorsCard, so nothing moves when the colors arrive. */
export default function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border bg-card shadow-xs">
      <Skeleton className="h-40 rounded-none" />
      <div className="flex h-[3.4375rem] flex-col justify-center gap-2 border-t px-3.5">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-2.5 w-1/4" />
      </div>
    </div>
  );
}
