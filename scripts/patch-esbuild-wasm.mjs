// esbuild-wasm's launcher (node_modules/esbuild/bin/esbuild) deletes every
// environment variable except a short allowlist before starting the Go
// WebAssembly runtime. On Windows that removes SystemRoot, which Node's OpenSSL
// needs for its random number source, so esbuild crashes at startup with
// "entropy source strength too weak". This keeps SystemRoot, matched without
// regard to case because some shells name it SYSTEMROOT.
//
// esbuild is aliased to esbuild-wasm (see "overrides" in package.json) because
// Windows Smart App Control blocks esbuild's unsigned native binary.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const launcher = fileURLToPath(
  new URL('../node_modules/esbuild/bin/esbuild', import.meta.url),
);
const anchor = 'if (esbuildUsedEnvVars.indexOf(key) < 0) {';
const patched =
  "if (esbuildUsedEnvVars.indexOf(key) < 0 && key.toLowerCase() !== 'systemroot') {";

if (!existsSync(launcher)) process.exit(0);

const src = readFileSync(launcher, 'utf8');
if (src.includes(patched)) process.exit(0);
if (!src.includes(anchor)) {
  // Native esbuild or a changed launcher: nothing to patch.
  process.exit(0);
}

writeFileSync(launcher, src.replace(anchor, patched));
console.log('patched esbuild-wasm launcher to keep SystemRoot');
