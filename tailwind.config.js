/** @type {import('tailwindcss').Config} */
export default {
  // Files Tailwind scans for class names. Only classes found here end up in the CSS.
  content: ['./index.html', './src/**/*.{ts,tsx}'],

  // Dark mode turns on when <html> has the "dark" class (we toggle it in ThemeContext).
  darkMode: 'selector',

  theme: {
    extend: {
      // Fonts from the design: Inter for text, Inter Tight for big headings (font-display).
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Inter Tight"', 'Inter', 'sans-serif'],
      },

      // Our own theme colors: these create classes like bg-brand, text-olive, bg-cream.
      colors: {
        // Buttons and active states (dark olive in light mode)
        brand: {
          DEFAULT: '#1c2117',
          dark: '#2b3322',
        },
        // The bright accent (logo, active tab, admin badge, focus rings in dark mode)
        lime: '#c7ed3e',
        // Light mode: page background
        cream: '#f3f1e6',
        // Light mode: text (DEFAULT) and the dark header bar (header)
        ink: {
          DEFAULT: '#1a1e14',
          header: '#171a12',
        },
        // Light mode: softer text (DEFAULT, soft, accent) and borders (line, field, card)
        olive: {
          DEFAULT: '#54584a',
          soft: '#6e7262',
          accent: '#6a7049',
          line: '#e2e0d2',
          field: '#dfddce',
          card: '#eceadf',
        },
        // Dark mode: page (DEFAULT), cards (card), inputs (input) and borders (line, field)
        night: {
          DEFAULT: '#101209',
          card: '#1b1f15',
          input: '#171a11',
          line: '#2e3323',
          field: '#343a28',
        },
        // Dark mode: text (DEFAULT) and softer text (muted)
        mist: {
          DEFAULT: '#eceee1',
          muted: '#9da389',
        },
        // Department badges: three colour sets, each with a dark-mode pair
        badge: {
          sand: '#e4e1be',
          'sand-text': '#4a4612',
          'sand-dark': '#3d3a1c',
          'sand-dark-text': '#ded9a6',
          leaf: '#d4ebcc',
          'leaf-text': '#2e5024',
          'leaf-dark': '#243e1c',
          'leaf-dark-text': '#aadf9a',
          plum: '#ebd6e6',
          'plum-text': '#6b3560',
          'plum-dark': '#3e2138',
          'plum-dark-text': '#e6b6db',
        },
      },
    },
  },
  plugins: [],
};
