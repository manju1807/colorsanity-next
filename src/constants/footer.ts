interface Column {
  title: string;
  items: { name: string; link: string }[];
}

export const mainColumns: Column[] = [
  {
    title: 'Features',
    items: [
      { name: 'Color Palette Generator', link: '/color-palletes' },
      { name: 'Gradient Generator', link: '/collections' },
      { name: 'Tints & Shades', link: '/tints' },
      { name: 'Real-Time Preview', link: '/preview' },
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
      { name: 'Blog', link: '#' },
      { name: 'Documentation', link: '#' },
      { name: 'Changelog', link: '#' },
      { name: 'Privacy Policy', link: '#' },
      { name: 'Terms of Service', link: '#' },
    ],
  },
];
