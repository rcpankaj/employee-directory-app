// PostCSS runs on our CSS during dev and build.
// Tailwind turns the @tailwind lines into real CSS; Autoprefixer adds browser prefixes.
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
