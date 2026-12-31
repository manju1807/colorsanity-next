/** Keeps the items whose name contains every word of the query. */
export const filterByName = <T extends { name: string }>(items: T[], query: string): T[] => {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return items.filter(({ name }) => words.every((word) => name.toLowerCase().includes(word)));
};
