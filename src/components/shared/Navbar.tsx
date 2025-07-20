import React from 'react';
import { ModeToggle } from '../themes/theme-toggle';
import ThemeMenu from '../themes/theme-menu';

const Navbar = () => {
  return (
    <header className="container flex flex-row justify-between items-center p-4">
      <p className="text-lg font-semibold">Navbar</p>
      <div className="flex flex-row gap-2">
        <ModeToggle />
        <ThemeMenu />
      </div>
    </header>
  );
};

export default Navbar;
