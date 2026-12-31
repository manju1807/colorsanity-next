'use client';

import { Search, Shuffle, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import CardSkeleton from '@/components/customs/CardSkeleton';
import CollectionPagination from '@/components/customs/CollectionPagination';
import ColorCard from '@/components/customs/ColorsCard';
import BackToTop from '@/components/shared/BackToTop';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import solidColors from '@/constants/data/solid-colors.json';
import gradientColors from '@/constants/data/ui-gradients.json';
import type { ColorData } from '@/types/colors';
import { filterByName } from '@/utils/filterColors';
import { shuffleArray } from '@/utils/randomizer';
import { colorsOf } from '@/utils/swatch';

const PAGE_SIZE = 16;
const SKELETON_KEYS = Array.from({ length: PAGE_SIZE }, (_, n) => `skeleton-${n}`);
const GRID = 'grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3 xl:grid-cols-4';

const COLLECTIONS = {
  'gradient-colors': { name: 'Gradients', one: 'gradient', many: 'gradients' },
  'solid-colors': { name: 'Solid colors', one: 'color', many: 'colors' },
} as const;

type CollectionTab = keyof typeof COLLECTIONS;
type Collections = Record<CollectionTab, ColorData[]>;

const shuffleCollections = (): Collections => ({
  'gradient-colors': shuffleArray(gradientColors),
  'solid-colors': shuffleArray(solidColors),
});

export default function CollectionsContent() {
  const tab: CollectionTab =
    useSearchParams().get('tab') === 'solid-colors' ? 'solid-colors' : 'gradient-colors';
  // The order is random, so it is made in the browser. A server order would not match.
  const [collections, setCollections] = useState<Collections | null>(null);
  const [query, setQuery] = useState('');
  // Kept with its tab, so a link to the other tab starts on page 1.
  const [paging, setPaging] = useState({ tab, page: 1 });
  const page = paging.tab === tab ? paging.page : 1;
  const setPage = (next: number) => setPaging({ tab, page: next });
  const toolbar = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => setCollections(shuffleCollections()), []);

  const matches = useMemo(
    () => (collections ? filterByName(collections[tab], query) : []),
    [collections, tab, query],
  );
  const totalPages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = matches.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const { one, many } = COLLECTIONS[tab];

  const changeTab = (value: string) => {
    setPage(1);
    window.history.replaceState(null, '', `/collections?tab=${value}`);
  };
  const changeQuery = (value: string) => {
    setPage(1);
    setQuery(value);
  };
  const changePage = (next: number) => {
    setPage(next);
    toolbar.current?.scrollIntoView({ block: 'start' });
  };
  const clearQuery = () => {
    changeQuery('');
    searchInput.current?.focus();
  };

  return (
    <Tabs value={tab} onValueChange={changeTab} className="relative gap-0">
      <BackToTop />
      <div
        ref={toolbar}
        className="flex scroll-mt-20 flex-col gap-3 pb-6 md:flex-row md:items-center"
      >
        <TabsList aria-label="Collection" className="w-full md:w-auto">
          {Object.entries(COLLECTIONS).map(([value, { name }]) => (
            <TabsTrigger key={value} value={value} className="md:px-4">
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        <p
          role="status"
          className="sr-only text-label font-normal text-muted-foreground md:not-sr-only"
        >
          {collections && `${matches.length} ${matches.length === 1 ? one : many}`}
        </p>
        <div className="flex gap-2 md:ml-auto">
          <div className="relative flex-1 md:w-72">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              ref={searchInput}
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              aria-label={`Search ${many} by name`}
              placeholder="Search by name"
              className="px-9"
            />
            {query && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Clear search"
                onClick={clearQuery}
                className="absolute top-1/2 right-1 size-7 -translate-y-1/2"
              >
                <X />
              </Button>
            )}
          </div>
          <Button
            variant="outline"
            disabled={!collections}
            onClick={() => {
              setPage(1);
              setCollections(shuffleCollections());
            }}
          >
            <Shuffle />
            Shuffle
          </Button>
        </div>
      </div>

      {Object.keys(COLLECTIONS).map((value) => (
        <TabsContent key={value} value={value} tabIndex={-1}>
          {!collections && (
            <div className={GRID} aria-busy="true">
              <span className="sr-only">Loading colors</span>
              {SKELETON_KEYS.map((key) => (
                <CardSkeleton key={key} />
              ))}
            </div>
          )}
          {collections && matches.length === 0 && (
            <div className="rounded-lg border border-dashed px-6 py-20 text-center">
              <h2 className="text-subheading">
                No {many} match “{query.trim()}”
              </h2>
              <p className="mt-1.5 text-label font-normal text-muted-foreground">
                Try a shorter word, or look in the other tab.
              </p>
              <Button variant="outline" className="mt-5" onClick={clearQuery}>
                Clear search
              </Button>
            </div>
          )}
          {visible.length > 0 && (
            <div className={GRID}>
              {visible.map((color) => (
                <ColorCard key={`${color.name}-${colorsOf(color).join()}`} colorData={color} />
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="pt-10">
              <CollectionPagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={changePage}
              />
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
