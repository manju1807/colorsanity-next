import { GithubIcon, LinkedinIcon } from '@/icons/BrandIcons';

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

export const socialLinks = [
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/manju1807/', Icon: LinkedinIcon },
  { name: 'GitHub', link: 'https://github.com/manju1807', Icon: GithubIcon },
];
