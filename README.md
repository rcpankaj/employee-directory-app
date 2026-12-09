# Employee Directory App

A React + TypeScript app built with Vite.

## Getting started

Requires Node.js 20.19+ or 22.12+ (Vite 7's minimum).

```sh
npm install
npm run dev
```

The dev server prints the local URL to open, by default http://localhost:5173.

## Scripts

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload                |
| `npm run build`   | Type-check with `tsc`, then build to `dist/`        |
| `npm run preview` | Serve the production build from `dist/` locally     |
| `npm run lint`    | Lint the project with ESLint                        |

## Tooling

- **Vite 7** with `@vitejs/plugin-react` 5
- **TypeScript 6.0**
- **ESLint** with `typescript-eslint`, `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`, configured in [eslint.config.js](eslint.config.js)

## Windows Smart App Control

The toolchain is set up so that it never runs a native (`.node` or `.exe`) binary. Windows 11's Smart App Control blocks unsigned native binaries, and many JavaScript build tools ship one. Under Smart App Control these tools fail with errors such as `An Application Control policy has blocked this file` or `Cannot find native binding`.

The constraints this sets, and how the project meets them:

| Tool       | Native by default         | What this project uses instead                                                 |
| ---------- | ------------------------- | ------------------------------------------------------------------------------ |
| Bundler    | Vite 8 uses Rolldown      | Vite 7, which uses Rollup and esbuild                                          |
| Rollup     | `@rollup/rollup-win32-*`  | `@rollup/wasm-node`, through `overrides` in `package.json`                     |
| esbuild    | `@esbuild/win32-*`        | `esbuild-wasm`, through `overrides` in `package.json`                          |
| TypeScript | TypeScript 7 (Go)         | TypeScript 6.0, written in JavaScript                                          |
| Linter     | oxlint                    | ESLint                                                                         |

Keep these in mind when changing dependencies:

- **Don't upgrade to Vite 8** or to TypeScript 7 unless Smart App Control is off on every machine that builds the project.
- **Check new dev tools for native binaries** before adding them. Tools written in Rust or Go (for example SWC, Biome, oxlint or Lightning CSS) usually ship one.
- **The WebAssembly versions are slower** than native ones. Expect slightly slower dev server starts and builds.

### The esbuild-wasm patch

[scripts/patch-esbuild-wasm.mjs](scripts/patch-esbuild-wasm.mjs) runs automatically after every `npm install` (the `postinstall` script). It fixes a bug in esbuild-wasm's launcher on Windows. The launcher deletes most environment variables before starting, including `SystemRoot`, and Node needs `SystemRoot` to generate random numbers. Without the patch esbuild crashes at startup, and Vite reports `The service was stopped` while loading `vite.config.ts`.

The script edits `node_modules/esbuild/bin/esbuild` to keep `SystemRoot`, matching the name regardless of capitalization. It does nothing if the launcher has already been patched or if its code has changed. If esbuild-wasm fixes the bug upstream, the script and the `postinstall` entry can be removed.

If you install with `--ignore-scripts`, run it yourself:

```sh
node scripts/patch-esbuild-wasm.mjs
```
