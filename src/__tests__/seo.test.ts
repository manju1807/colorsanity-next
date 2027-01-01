import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/local', () => ({ default: () => ({ variable: '' }) }));

const PAGES = ['', 'collections', 'color-palettes', 'patterns', 'tints'];

const load = async (page: string) => {
  const folder = page ? `/${page}` : '';
  return (await import(/* @vite-ignore */ `${process.cwd()}/src/app${folder}/page.tsx`)).metadata;
};

describe('search tags', () => {
  it.each(PAGES)('/%s has its own address, title, description and social card', async (page) => {
    const metadata = await load(page);

    expect(metadata.alternates.canonical).toBe(`/${page}`);
    expect(metadata.title.length).toBeLessThanOrEqual(60);
    expect(metadata.description.length).toBeGreaterThanOrEqual(110);
    expect(metadata.description.length).toBeLessThanOrEqual(160);
    expect(metadata.openGraph).toMatchObject({ url: `/${page}`, title: metadata.title });
  });

  it('uses no title or description twice', async () => {
    const all = await Promise.all(PAGES.map(load));

    expect(new Set(all.map(({ title }) => title)).size).toBe(PAGES.length);
    expect(new Set(all.map(({ description }) => description)).size).toBe(PAGES.length);
  });

  it('keeps the preview page out of search and out of the sitemap', async () => {
    const { default: sitemap } = await import('../app/sitemap');

    expect((await load('preview')).robots).toMatchObject({ index: false, follow: true });
    expect(sitemap().map(({ url }) => new URL(url).pathname)).toEqual(
      expect.arrayContaining(PAGES.map((page) => `/${page}`)),
    );
    expect(sitemap()).toHaveLength(PAGES.length);
  });
});
