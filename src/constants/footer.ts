interface Column {
  title: string;
  items: { name: string; link: string }[];
}

export const mainColumns: Column[] = [
  {
    title: 'Tools',
    items: [
      { name: 'Palette generator', link: '/color-palettes' },
      { name: 'Tints and shades', link: '/tints' },
      { name: 'Hero patterns', link: '/patterns' },
    ],
  },
  {
    title: 'Collections',
    items: [
      { name: 'Gradients', link: '/collections' },
      { name: 'Solid colors', link: '/collections?tab=solid-colors' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { name: 'Documentation', link: 'https://github.com/manju1807/colorsanity-next#readme' },
      { name: 'Source code', link: 'https://github.com/manju1807/colorsanity-next' },
    ],
  },
];
