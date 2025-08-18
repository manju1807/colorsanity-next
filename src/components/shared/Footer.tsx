import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { mainColumns } from "@/constants/footer";
import Image from "next/image";

import LOGOSVG from "../../../public/logoipsum-custom-logo.svg";
import LOGOSVGDark from "../../../public/logoipsum-custom-logo (1).svg";

export default function Footer() {
  return (
    <footer className="bg-background text-muted-foreground py-16 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-6 space-x-2">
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
            </div>
            <p className="mb-6 text-sm leading-relaxed">
              Create, customize, and explore stunning color palettes, gradients,
              and CSS code snippets. Perfect for designers, developers, and
              creatives.
            </p>
            <Link
              href="/collections"
              className="bg-primary text-sm text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors duration-300"
            >
              Get Started Now
            </Link>
          </div>

          {/* Feature Links */}
          {mainColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-lg font-semibold mb-4 text-foreground">
                {col.title}
              </h3>
              <ul>
                {col.items.map((item) => (
                  <li key={item.name} className="mb-1">
                    <Link
                      href={item.link}
                      className="hover:text-foreground text-sm transition-colors hover:underline"
                      prefetch
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-4 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Social Media Links */}
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a
                href="https://www.linkedin.com/in/manju1807/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-muted-foreground hover:text-foreground transition-all duration-300 ease-in-out cursor-pointer" />
              </a>
              <a
                href="https://github.com/manju1807"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
              >
                <Github className="h-5 w-5 text-muted-foreground hover:text-foreground transition-all duration-300 ease-in-out cursor-pointer" />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-sm">
              ©{new Date().getFullYear()} ColorSanity. Made with ❤️ by Manjunath R
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
