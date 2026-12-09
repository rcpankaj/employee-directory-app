/** @type {import('tailwindcss').Config} */
export default {
  // Files Tailwind scans for class names. Only classes found here end up in the CSS.
  content: ['./index.html', './src/**/*.{ts,tsx}'],

  // Dark mode turns on when <html> has the "dark" class (we toggle it in ThemeContext).
  darkMode: 'selector',

  theme: {
    extend: {
      // Our own theme colors: these create classes like bg-brand, text-brand, bg-brand-dark.
      colors: {
        brand: {
          DEFAULT: '#4f46e5',
          dark: '#4338ca',
        },
      },
    },
  },
  plugins: [],
};
