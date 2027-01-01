import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { mainColumns } from '@/constants/footer';
import { GithubIcon, LinkedinIcon } from '@/icons/BrandIcons';
import Logo from './Logo';

const socialLinks = [
  { name: 'LinkedIn', link: 'https://www.linkedin.com/in/manju1807/', Icon: LinkedinIcon },
  { name: 'GitHub', link: 'https://github.com/manju1807', Icon: GithubIcon },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t">
      <div className="page-container">
        <div className="grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:py-14">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-label font-normal text-muted-foreground">
              Create and explore color palettes, gradients, tints and patterns, and copy the CSS.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-5">
              <Link href="/color-palettes">Build a palette</Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-3">
            {mainColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-label">{column.title}</h2>
                <ul className="mt-3 space-y-1">
                  {column.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.link}
                        className="inline-block rounded-sm py-1 text-label font-normal text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 border-t py-4">
          <p className="text-caption text-muted-foreground">
            © {new Date().getFullYear()} ColorSanity. Made by Manjunath R.
          </p>
          <div className="-mr-2 flex">
            {socialLinks.map(({ name, link, Icon }) => (
              <Button key={name} asChild variant="ghost" size="icon">
                <a href={link} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <Icon />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
