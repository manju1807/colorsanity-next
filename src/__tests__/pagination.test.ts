import { describe, expect, it } from 'vitest';
import { filterByName } from '../utils/filterColors';
import { getPageItems } from '../utils/pagination';

describe('getPageItems', () => {
  it('shows every page when there are few', () => {
    expect(getPageItems(1, 1)).toEqual([1]);
    expect(getPageItems(2, 4)).toEqual([1, 2, 3, 4]);
  });

  it('keeps the first and last page in reach', () => {
    expect(getPageItems(1, 19)).toEqual([1, 2, 3, 4, 5, 'gap-end', 19]);
    expect(getPageItems(10, 19)).toEqual([1, 'gap-start', 8, 9, 10, 11, 12, 'gap-end', 19]);
    expect(getPageItems(19, 19)).toEqual([1, 'gap-start', 15, 16, 17, 18, 19]);
  });
});

describe('filterByName', () => {
  const items = [{ name: 'Coral Reef' }, { name: 'Coral Garden' }];

  it('matches every word in any order and case', () => {
    expect(filterByName(items, ' REEF coral ')).toEqual([{ name: 'Coral Reef' }]);
    expect(filterByName(items, '')).toEqual(items);
    expect(filterByName(items, 'blue')).toEqual([]);
  });
});
