// Font class declarations for Tailwind CSS
declare module 'tailwindcss' {
  interface FontFamily {
    'manrope': string;
    'inter': string;
    'roboto': string;
    'open-sans': string;
    'lato': string;
    'montserrat': string;
    'poppins': string;
  }
}

// Extend the global CSS module
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
} 