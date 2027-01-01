import ThemeMenu from '../themes/theme-menu';
import { ModeToggle } from '../themes/theme-toggle';
import Logo from './Logo';
import MainNav from './MainNav';
import MobileNav from './MobileNav';

const Navbar = () => {
  return (
    <header className="site-header sticky top-0 z-40 border-b bg-background">
      <div className="page-container flex h-14 items-center justify-between gap-6">
        <div className="flex h-full items-center gap-7">
          <Logo />
          <MainNav />
        </div>
        <div className="-mr-2.5 flex items-center gap-1">
          <ModeToggle />
          <ThemeMenu />
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
