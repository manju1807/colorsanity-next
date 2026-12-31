'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { ChevronUp, Search } from 'lucide-react';
import CardSkeleton from '@/components/customs/CardSkeleton';
import ColorCard from '@/components/customs/ColorsCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from '@/components/ui/pagination';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import solidColors from '@/constants/data/solid-colors.json';
import gradientColors from '@/constants/data/ui-gradients.json';
import type { GradientColor, SolidColor } from '@/types/colors';
import { shuffleArray } from '@/utils/randomizer';

const PAGE_SIZE = 16;
const SKELETON_KEYS = Array.from({ length: PAGE_SIZE }, (_, n) => `skeleton-${n}`);

export default function ColorCollections() {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('gradient-colors');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isPageChanging, setIsPageChanging] = useState(false);
  const [shuffledSolidColorData, setShuffledSolidColorData] = useState<SolidColor[]>([]);
  const [shuffledGradientColorData, setShuffledGradientColorData] = useState<GradientColor[]>([]);

  const contentRef = useRef<HTMLDivElement>(null);
  const pageChangeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Filter colors function
  const filterColors = useCallback((colors: Array<SolidColor | GradientColor>, query: string) => {
    const searchTerms = query.toLowerCase().trim().split(/\s+/);
    return colors.filter((color) =>
      searchTerms.every((term) => {
        const hasTag =
          'tags' in color &&
          Array.isArray(color.tags) &&
          color.tags.every((tag: string) => typeof tag === 'string');
        return (
          color.name.toLowerCase().includes(term) ||
          (hasTag && (color.tags as string[]).some((tag) => tag.toLowerCase().includes(term)))
        );
      }),
    );
  }, []);

  // Computed values
  const filteredSolids = searchQuery
    ? filterColors(shuffledSolidColorData, searchQuery)
    : shuffledSolidColorData;

  const filteredGradients = searchQuery
    ? filterColors(shuffledGradientColorData, searchQuery)
    : shuffledGradientColorData;

  const paginatedColors = useMemo(() => {
    const currentData = activeTab === 'solid-colors' ? filteredSolids : filteredGradients;
    return currentData.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  }, [activeTab, currentPage, filteredSolids, filteredGradients]);

  const totalPages = useMemo(
    () =>
      Math.ceil(
        (activeTab === 'solid-colors' ? filteredSolids.length : filteredGradients.length) /
          PAGE_SIZE,
      ) || 1,
    [activeTab, filteredSolids, filteredGradients],
  );

  const totalItems = useMemo(
    () => (activeTab === 'solid-colors' ? filteredSolids.length : filteredGradients.length),
    [activeTab, filteredSolids, filteredGradients],
  );

  // Setup intersection observer
  const setupIntersectionObserver = useCallback(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShowBackToTop(!entry.isIntersecting);
        });
      },
      { threshold: 0.1 },
    );

    if (contentRef.current) observerRef.current.observe(contentRef.current);
  }, []);

  // Handle page change
  const handlePageChange = useCallback(
    (page: number) => {
      const newPage = Math.min(Math.max(1, page), totalPages);
      if (newPage === currentPage) return;

      setIsPageChanging(true);
      setCurrentPage(newPage);

      if (pageChangeTimeoutRef.current) clearTimeout(pageChangeTimeoutRef.current);
      pageChangeTimeoutRef.current = setTimeout(() => {
        setIsPageChanging(false);
      }, 300);
    },
    [currentPage, totalPages],
  );

  // Generate pagination items
  const getPaginationItems = () => {
    const items = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous page button
    items.push(
      <PaginationItem key="prev">
        <PaginationPrevious
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (currentPage > 1) handlePageChange(currentPage - 1);
          }}
          className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
        />
      </PaginationItem>,
    );

    // First page
    if (startPage > 1) {
      items.push(
        <PaginationItem key={1}>
          <Button
            variant={1 === currentPage ? 'default' : 'ghost'}
            onClick={() => handlePageChange(1)}
          >
            1
          </Button>
        </PaginationItem>,
      );
      if (startPage > 2) {
        items.push(<PaginationEllipsis key="ellipsis-start" />);
      }
    }

    // Middle pages
    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <PaginationItem key={i}>
          <Button
            variant={i === currentPage ? 'default' : 'ghost'}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </Button>
        </PaginationItem>,
      );
    }

    // Last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(<PaginationEllipsis key="ellipsis-end" />);
      }
      items.push(
        <PaginationItem key={totalPages}>
          <Button
            variant={totalPages === currentPage ? 'default' : 'ghost'}
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </Button>
        </PaginationItem>,
      );
    }

    // Next page button
    items.push(
      <PaginationItem key="next">
        <PaginationNext
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (currentPage < totalPages) handlePageChange(currentPage + 1);
          }}
          className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
        />
      </PaginationItem>,
    );

    return items;
  };

  // Effects
  useEffect(() => {
    const loadData = async () => {
      try {
        setShuffledSolidColorData(shuffleArray(solidColors));
        setShuffledGradientColorData(shuffleArray(gradientColors));
        setupIntersectionObserver();
      } catch (error) {
        console.error('Error loading color data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();

    return () => {
      observerRef.current?.disconnect();
      if (pageChangeTimeoutRef.current) clearTimeout(pageChangeTimeoutRef.current);
    };
  }, [setupIntersectionObserver]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: a new tab or search must reset the page
  useEffect(() => {
    setCurrentPage(1);
    window.scrollTo({ top: 0 });
  }, [activeTab, searchQuery]);

  return (
    <div className="container relative px-4 md:px-24 py-12 z-10" ref={contentRef}>
      {/* Header */}
      <div className="min-h-full min-w-full mb-12 space-y-4 flex flex-col items-center justify-center">
        <h1 className="text-center text-5xl font-extrabold tracking-tight leading-tight text-foreground">
          Color Collections
        </h1>
        <p className="text-center text-sm text-foreground max-w-md">
          Explore our curated collection of colors and gradients for your next project
        </p>
        <p className="text-xs text-foreground tracking-tight">Made with ❤️ by Manjunath R</p>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 py-4">
          <TabsList className="grid w-full md:w-auto grid-cols-2">
            <TabsTrigger value="gradient-colors" className="px-8">
              Gradients
            </TabsTrigger>
            <TabsTrigger value="solid-colors" className="px-8">
              Solid Colors
            </TabsTrigger>
          </TabsList>

          <div className="w-full md:w-auto relative bg-background border-border">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search colors..."
              className="w-full md:w-[300px] pl-10 border-border"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="h-8 w-8 text-primary">Loading...</div>
          </div>
        ) : (
          <div key={activeTab}>
            <TabsContent value={activeTab} className="space-y-8">
              <div className="relative min-h-[400px]">
                {!isPageChanging ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {paginatedColors.map((color) => (
                      <ColorCard
                        key={color.name}
                        colorData={color}
                        className="hover:scale-105 hover:shadow-lg motion-reduce:hover:transform-none"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {SKELETON_KEYS.map((key) => (
                      <CardSkeleton key={key} />
                    ))}
                  </div>
                )}
              </div>

              {totalItems === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No colors found matching your search.
                </div>
              ) : totalItems > PAGE_SIZE ? (
                <div className="flex justify-center py-8">
                  <Pagination>
                    <PaginationContent>{getPaginationItems()}</PaginationContent>
                  </Pagination>
                </div>
              ) : null}
            </TabsContent>
          </div>
        )}
      </Tabs>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-primary text-primary-foreground shadow-lg transition-opacity duration-300 ${
          showBackToTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ChevronUp className="h-6 w-6" />
      </button>
    </div>
  );
}
