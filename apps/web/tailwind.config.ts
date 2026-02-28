import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary, #E63946)',
        secondary: 'var(--color-secondary, #457B9D)',
        surface: 'var(--color-surface, #F8F9FA)',
        accent: 'var(--color-accent, #F4A261)',
      },
      fontFamily: {
        heading: ['var(--font-heading, "Playfair Display")', 'serif'],
        body: ['var(--font-body, "Inter")', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
