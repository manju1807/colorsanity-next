'use client';

import { useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAppSelector } from '@/hooks/useStore';
import GradientSquares from '@/icons/GradientSquare';
import { testimonials } from '@/constants/testimonials';
import TestimonialCard from '@/components/customs/TestimonialCard';

export default function Home() {
  const cardsRef = useRef<NodeListOf<HTMLElement> | null>(null);
  const currentRadius = useAppSelector((state) => state.theme.borderRadius);
  const currentBorderWidth = useAppSelector((state) => state.theme.borderWidth);
  const innerBorderRadius = useMemo(() => currentRadius * 0.75, [currentRadius]);

  // CSS variables for consistent hydration
  const style = {
    '--radius': `${currentRadius}rem`,
    '--border-width': `${currentBorderWidth}px`,
    '--inner-radius': `${innerBorderRadius}rem`,
  } as React.CSSProperties;

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      const cards = document.querySelectorAll<HTMLElement>('.card');
      cardsRef.current = cards;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('hover-effect', entry.isIntersecting);
          });
        },
        { threshold: 0.8 },
      );

      cards.forEach((card) => observer.observe(card));

      return () => {
        cards.forEach((card) => observer.unobserve(card));
      };
    }
  }, []);

  return (
    <div className="bg-background text-foreground" style={style}>
      {/* Hero Section */}
      <section className="container min-h-[50vh] md:min-h-screen flex flex-col justify-center items-center text-center p-4 pt-12 md:pt-0 md:p-8 bg-gradient-to-b from-background/10 to-background">
        <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-md md:max-w-3xl mb-4">
          Elevate Your Projects with <span className="text-primary">ColorSanity</span>
        </h1>
        <p className="text-sm md:text-md text-muted-foreground mb-8 max-w-xl">
          Generate, customize, and explore beautiful colors, gradients, and CSS code snippets.
          Perfect for designers, developers, and creatives.
        </p>
        <div className="flex flex-row space-y-0 space-x-4">
          <Link
            href="/collections"
            className="bg-primary text-sm text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Get Started
          </Link>
          <Link
            href="/collections"
            className="bg-secondary text-sm text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary/90 transition-colors cursor-pointer"
          >
            Explore Collections
          </Link>
        </div>
        {/* Updated 3D Placeholder with Texture and Animation */}
        <div className="mt-8 md:mt-12 w-full max-w-5xl h-48 md:h-96 rounded-lg shadow-2xl relative overflow-hidden flex items-center justify-center cursor-pointer">
          {/* Texture Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 animate-texture"></div>
          {/* Animated Moving Elements */}
          <div className="absolute inset-0 animate-move">
            <div className="w-36 h-36 bg-white/10 rounded-full absolute -bottom-1/4 left-3"></div>
            <div className="w-32 h-32 bg-white/10 rounded-full absolute top-1/4 left-1/4"></div>
            <div className="w-24 h-24 bg-white/20 rounded-full absolute bottom-1/4 right-1/4"></div>
            <div className="w-16 h-16 bg-white/30 rounded-full absolute top-1/3 right-1/3"></div>
            <div className="w-12 h-12 bg-white/40 rounded-full absolute top-1/2 left-1/2"></div>
            <div className="w-44 h-44 bg-white/10 rounded-full absolute -top-4 -right-4"></div>
          </div>
          {/* Overlay Text or Content */}
          <div className="relative text-white text-lg md:text-3xl font-bold z-40 drop-shadow-sm">
            Explore the Magic of Colors
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-8 md:py-16 px-4 md:px-8">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
          {/* Color Palette Generator */}
          <div
            className="md:col-span-2 md:row-span-2 bg-card border border-border/40 hover:border-border p-6 md:p-8 hover:shadow-xl transition-all relative overflow-clip card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <h3 className="text-lg md:text-2xl font-semibold mb-4">Color Palette Generator</h3>
            <p className="text-sm md:text-md text-muted-foreground mb-4">
              Create custom color palettes with ease. Perfect for branding and design projects.
            </p>
            <div className="mt-auto flex gap-2">
              <div
                className="h-8 w-8 rounded-full bg-primary"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
              <div
                className="h-8 w-8 rounded-full bg-secondary"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
              <div
                className="h-8 w-8 rounded-full bg-accent"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
            </div>
            <div className="hidden md:flex absolute -right-2 md:-right-8 bottom-0 md:bottom-12 h-2/3 w-2/3">
              <GradientSquares
                width={460}
                height={460}
                scale={1.2}
                customBlueGradient={['#000033', '#000099', '#3333FF', '#9999FF']}
              />
            </div>
          </div>

          {/* Gradient Generator */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 md:p-8 hover:shadow-xl transition-all card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <h3 className="text-base md:text-xl font-semibold mb-4">Gradient Generator</h3>
            <p className="text-sm text-muted-foreground">
              Generate stunning gradients for your designs.
            </p>
            <div
              className="mt-4 h-16 bg-gradient-to-r from-purple-500 to-pink-500"
              style={{ borderRadius: 'var(--inner-radius)' }}
            ></div>
          </div>

          {/* Tints & Shades */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 md:p-8 hover:shadow-xl transition-all card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <h3 className="text-base md:text-xl font-semibold mb-4">Tints & Shades</h3>
            <p className="text-sm text-muted-foreground">Explore color variations.</p>
            <div className="mt-4 flex flex-row gap-2">
              {[...Array(10)].map((_, index) => (
                <div
                  key={`tint-shade-${index}`}
                  className="h-16 w-full md:w-4"
                  style={{
                    borderRadius: 'var(--inner-radius)',
                    backgroundColor: `rgba(71, 85, 105, ${index * 0.1})`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* CSS Code Export */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 md:p-8 hover:shadow-xl transition-all card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <h3 className="text-base md:text-xl font-semibold mb-4">CSS Code Export</h3>
            <p className="text-sm text-muted-foreground">Copy code with one click.</p>
            <div
              className="mt-4 font-mono text-sm bg-muted p-2 cursor-pointer"
              style={{ borderRadius: 'var(--inner-radius)' }}
            >
              background: linear-gradient(...)
            </div>
          </div>

          {/* Collections */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 md:p-8 hover:shadow-xl transition-all card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <h3 className="text-base md:text-xl font-semibold mb-4">Curated Collections</h3>
            <p className="text-sm text-muted-foreground">Browse our handpicked color schemes.</p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              <div
                className="h-12 bg-slate-600"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
              <div
                className="h-12 bg-emerald-500"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
              <div
                className="h-12 bg-amber-400"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
              <div
                className="h-12 bg-rose-400"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
              <div
                className="h-12 bg-sky-400"
                style={{ borderRadius: 'var(--inner-radius)' }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section className="container py-8 md:py-16 px-4 md:px-8">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">
          Explore Collections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* Solid Colors Card */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 rounded-lg hover:shadow-xl transition-all relative overflow-clip flex flex-col card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <div className="flex flex-col items-center text-center flex-grow">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-primary-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="text-base md:text-xl font-semibold mb-4">Solid Colors</h3>
              <p className="text-sm md:text-md text-muted-foreground mb-6">
                Explore our handpicked color palette.
              </p>
              <div className="flex gap-2 mb-6">
                <div
                  className="w-8 h-8 bg-red-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-8 h-8 bg-blue-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-8 h-8 bg-green-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
              </div>
            </div>
            <Link
              href="/collections"
              className="text-primary hover:text-primary/80 transition-colors mt-auto cursor-pointer"
            >
              Explore →
            </Link>
          </div>

          {/* Gradients Card */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 rounded-lg hover:shadow-xl transition-all relative overflow-clip flex flex-col card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <div className="flex flex-col items-center text-center flex-grow">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-base md:text-xl font-semibold mb-4">Gradients</h3>
              <p className="text-sm md:text-md text-muted-foreground mb-6">
                Discover beautiful gradients to elevate your designs.
              </p>
              <div className="flex flex-row gap-2 mb-6 w-full">
                <div
                  className="w-full h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-full h-8 bg-gradient-to-r from-blue-500 to-teal-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-full h-8 bg-gradient-to-r from-orange-500 to-yellow-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
              </div>
            </div>
            <Link
              href="/collections"
              className="text-primary hover:text-primary/80 transition-colors mt-auto cursor-pointer"
            >
              Explore →
            </Link>
          </div>

          {/* Tints & Shades Card */}
          <div
            className="bg-card border border-border/40 hover:border-border p-6 rounded-lg hover:shadow-xl transition-all relative overflow-clip flex flex-col card cursor-pointer"
            style={{ borderRadius: 'var(--radius)', borderWidth: 'var(--border-width)' }}
          >
            <div className="flex flex-col items-center text-center flex-grow">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-secondary-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 14v6m-3-3h6M6 10h2a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2zm10 0h2a2 2 0 002-2V6a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2zM6 20h2a2 2 0 002-2v-2a2 2 0 00-2-2H6a2 2 0 00-2 2v2a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-base md:text-xl font-semibold mb-4">Tints & Shades</h3>
              <p className="text-sm md:text-md text-muted-foreground mb-6">
                Explore tints and shades for any color in our collection.
              </p>
              <div className="flex flex-row gap-2 mb-6 w-full">
                <div
                  className="w-full h-8 bg-blue-100 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-full h-8 bg-blue-300 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-full h-8 bg-blue-500 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
                <div
                  className="w-full h-8 bg-blue-700 rounded"
                  style={{ borderRadius: 'var(--inner-radius)' }}
                ></div>
              </div>
            </div>
            <Link
              href="/tints"
              className="text-primary hover:text-primary/80 transition-colors mt-auto cursor-pointer"
            >
              Explore →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container py-8 md:py-16 px-4 md:px-8">
        <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">
          What Our Users Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted text-foreground py-8 md:py-16 px-4 md:px-8">
        <div className="container mx-auto flex flex-col md:flex-row gap-4 md:gap-6 min-h-[50dvh]">
          <div className="flex flex-col w-full px-4 md:px-16 justify-center">
            <h3 className="text-lg font-semibold mb-4 relative text-foreground">
              <span className="z-20">Hello fellow creators!</span>
              <div className="absolute bg-blue-400 h-2 w-32 top-4 z-0 opacity-30"></div>
            </h3>
            <p className="text-sm mb-4">
              I'm Manjunath R, the creator and developer behind the{' '}
              <b className="text-foreground">ColorSanity</b>.
            </p>
            <p className="text-sm mb-4">
              For years, I struggled to craft visually appealing designs for projects, brands, and
              interfaces. It often required advanced design skills or countless hours of trial and
              error.
            </p>
            <p className="text-sm mb-4">
              That's why I created <b className="text-foreground">ColorSanity</b>. My goal is to
              empower everyone to create professional-quality designs effortlessly, without needing
              prior design experience.
            </p>
            <p className="text-sm font-semibold">- Manjunath R ❤️</p>
          </div>

          <div className="flex flex-col w-full justify-center items-center">
            <div className="h-48 w-48 md:h-60 md:w-60 rounded-xl shadow-xl border-border card cursor-pointer">
              <Image
                className="grayscale hover:grayscale-0 transition-all duration-300 ease-in-out"
                src="https://manjunath18.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FDP.630992a6.png&w=1080&q=100"
                alt="Manjunath R's profile picture"
                width={240}
                height={240}
                priority
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
