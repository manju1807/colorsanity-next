import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../themes/theme-toggle";
import ThemeMenu from "../themes/theme-menu";
import Image from "next/image";

import LOGOSVG from "../../../public/logoipsum-custom-logo.svg";
import LOGOSVGDark from "../../../public/logoipsum-custom-logo (1).svg";

const Navbar = () => {
  return (
    <header className="container flex flex-row justify-between items-center p-4 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="text-lg font-semibold hover:text-primary transition-colors"
        >
          {/* Light theme logo */}
          <Image
            src={LOGOSVG}
            alt="logo"
            priority
            height={25}
            className="block dark:hidden"
          />
          {/* Dark theme logo */}
          <Image
            src={LOGOSVGDark}
            alt="logo-dark"
            priority
            height={25}
            className="hidden dark:block"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/collections">Collections</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/tints">Tints</Link>
          </Button>
        </nav>
      </div>

      {/* Right-side actions */}
      <div className="flex flex-row gap-2">
        <ModeToggle />
        <ThemeMenu />
      </div>
    </header>
  );
};

export default Navbar;
