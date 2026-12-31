'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from '@/components/ui/pagination';
import { getPageItems } from '@/utils/pagination';

interface CollectionPaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function CollectionPagination({
  page,
  totalPages,
  onPageChange,
}: CollectionPaginationProps) {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <Button
            variant="ghost"
            aria-label="Previous page"
            // Not "disabled", which would drop keyboard focus on the first and last page.
            aria-disabled={page === 1}
            onClick={() => page > 1 && onPageChange(page - 1)}
          >
            <ChevronLeft />
            Previous
          </Button>
        </PaginationItem>
        <PaginationItem className="px-2 text-label tabular-nums sm:hidden">
          {page} of {totalPages}
        </PaginationItem>
        {getPageItems(page, totalPages).map((item) => (
          <PaginationItem key={item} className="hidden sm:block">
            {typeof item === 'number' ? (
              <Button
                variant={item === page ? 'outline' : 'ghost'}
                size="icon"
                className="tabular-nums"
                aria-label={`Page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                onClick={() => onPageChange(item)}
              >
                {item}
              </Button>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <Button
            variant="ghost"
            aria-label="Next page"
            aria-disabled={page === totalPages}
            onClick={() => page < totalPages && onPageChange(page + 1)}
          >
            Next
            <ChevronRight />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
