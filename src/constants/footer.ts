interface Column {
  title: string;
  items: { name: string; link: string }[];
}

export const mainColumns: Column[] = [
  {
    title: 'Features',
    items: [
      { name: 'Color Palette Generator', link: '/color-palettes' },
      { name: 'Gradient Generator', link: '/collections' },
      { name: 'Tints & Shades', link: '/tints' },
    ],
  },
  {
    title: 'Collections',
    items: [
      { name: 'Solid Colors', link: '/collections' },
      { name: 'Gradients', link: '/collections' },
      { name: 'Tints & Shades', link: '/tints' },
      { name: 'Custom Palettes', link: '/color-palettes' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { name: 'Documentation', link: 'https://github.com/manju1807/colorsanity-next#readme' },
      { name: 'Source Code', link: 'https://github.com/manju1807/colorsanity-next' },
    ],
  },
];
