// Tells TypeScript which variables we put in `.env`.
// Vite only exposes variables that start with `VITE_` to the browser code.
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
