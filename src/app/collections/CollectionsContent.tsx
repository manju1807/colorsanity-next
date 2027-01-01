'use client';

import { Search, Shuffle, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useMemo, useRef, useState, useSyncExternalStore } from 'react';
import CollectionPagination from '@/components/customs/CollectionPagination';
import CollectionSkeleton, { CARD_GRID } from '@/components/customs/CollectionSkeleton';
import ColorCard from '@/components/customs/ColorsCard';
import Reveal from '@/components/motion/Reveal';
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
// Cards arrive row by row. Four is the widest row.
const COLUMNS = 4;
const CARD_DELAY_MS = 60;

const COLLECTIONS = {
  'gradient-colors': { name: 'Gradients', one: 'gradient', many: 'gradients' },
  'solid-colors': { name: 'Solid colors', one: 'color', many: 'colors' },
} as const;

type CollectionTab = keyof typeof COLLECTIONS;
type Collections = Record<CollectionTab, ColorData[]>;

const neverChanges = () => () => undefined;
const inBrowser = () => true;
const onServer = () => false;

const shuffleCollections = (): Collections => ({
  'gradient-colors': shuffleArray(gradientColors),
  'solid-colors': shuffleArray(solidColors),
});

export default function CollectionsContent() {
  const tab: CollectionTab =
    useSearchParams().get('tab') === 'solid-colors' ? 'solid-colors' : 'gradient-colors';
  // The order is random, so only the browser may draw it. A server order would not match.
  const isBrowser = useSyncExternalStore(neverChanges, inBrowser, onServer);
  const [collections, setCollections] = useState(shuffleCollections);
  const [query, setQuery] = useState('');
  // Kept with its tab, so a link to the other tab starts on page 1.
  const [paging, setPaging] = useState({ tab, page: 1 });
  const page = paging.tab === tab ? paging.page : 1;
  const setPage = (next: number) => setPaging({ tab, page: next });
  const toolbar = useRef<HTMLDivElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => filterByName(collections[tab], query), [collections, tab, query]);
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

  if (!isBrowser) return <CollectionSkeleton />;

  return (
    <Tabs value={tab} onValueChange={changeTab} className="relative gap-0">
      <BackToTop />
      <div
        ref={toolbar}
        className="reveal flex scroll-mt-20 flex-col gap-3 pb-6 md:flex-row md:items-center"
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
          {matches.length} {matches.length === 1 ? one : many}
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
            onClick={() => {
              setPage(1);
              setCollections(shuffleCollections());
            }}
          >
            <Shuffle className="turn-on-press" />
            Shuffle
          </Button>
        </div>
      </div>

      {Object.keys(COLLECTIONS).map((value) => (
        <TabsContent key={value} value={value} tabIndex={-1}>
          {matches.length === 0 && (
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
            <div className={CARD_GRID}>
              {visible.map((color, i) => (
                <Reveal key={`${color.name}-${colorsOf(color).join()}`}>
                  <div style={{ animationDelay: `${(i % COLUMNS) * CARD_DELAY_MS}ms` }}>
                    <ColorCard colorData={color} />
                  </div>
                </Reveal>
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
