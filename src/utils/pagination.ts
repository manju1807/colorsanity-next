export type PageItem = number | 'gap-start' | 'gap-end';

const WINDOW = 5;

/** The page buttons to show: up to five around the current page, with the first and last. */
export const getPageItems = (page: number, totalPages: number): PageItem[] => {
  const latestStart = Math.max(1, totalPages - WINDOW + 1);
  const start = Math.min(Math.max(1, page - Math.floor(WINDOW / 2)), latestStart);
  const end = Math.min(totalPages, start + WINDOW - 1);
  const middle = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return [
    ...(start > 1 ? [1] : []),
    ...(start > 2 ? (['gap-start'] as const) : []),
    ...middle,
    ...(end < totalPages - 1 ? (['gap-end'] as const) : []),
    ...(end < totalPages ? [totalPages] : []),
  ];
};
