// Subsets the Japanese fonts down to the characters the site actually uses.
//
// The full fonts live in src/assets/fonts/source/ (~600 KB each); the site loads the
// subsets written to src/assets/fonts/. It runs before every build (`pnpm build`);
// run `pnpm fonts:subset` by hand to see new characters in `pnpm dev`.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import subsetFont from 'subset-font';

const root = new URL('..', import.meta.url).pathname;
const sourceDir = join(root, 'src/assets/fonts/source');
const outDir = join(root, 'src/assets/fonts');

/** Every file that can hold text shown on the page. */
const textDirs = ['src/i18n', 'src/data', 'src/components', 'src/layouts', 'src/pages'];

const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');

/** Always kept, so everyday copy changes and what visitors type in the form stay in the font. */
const baseline = [
  range(0x20, 0x7e), // ASCII
  range(0xa0, 0xff), // Latin-1 (Spanish accents, ¿ ¡)
  '‘’“”–—…€',
  range(0x3000, 0x303f), // Japanese punctuation
  range(0x3041, 0x3096), // hiragana
  range(0x3099, 0x309e),
  range(0x30a0, 0x30ff), // katakana
  range(0xff01, 0xff5e), // full-width forms
].join('');

async function collectText(dir) {
  let text = '';
  for (const entry of await readdir(dir, { withFileTypes: true, recursive: true })) {
    if (!entry.isFile() || !/\.(astro|ts|js|mjs|md|mdx|json)$/.test(entry.name)) continue;
    text += await readFile(join(entry.parentPath, entry.name), 'utf8');
  }
  return text;
}

let text = baseline;
for (const dir of textDirs) text += await collectText(join(root, dir));
const characters = [...new Set(text)].filter((char) => char > '\u001f').join('');

for (const file of await readdir(sourceDir)) {
  if (!file.endsWith('.woff2')) continue;
  const source = await readFile(join(sourceDir, file));
  const subset = await subsetFont(source, characters, {
    targetFormat: 'woff2',
    // `halt` sets Japanese punctuation at half width (see global.css)
    keepFeatures: ['halt', 'palt', 'kern', 'liga', 'ccmp', 'locl', 'mark', 'mkmk'],
  });
  await writeFile(join(outDir, file), subset);
  const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;
  console.log(`${file}: ${kb(source.length)} → ${kb(subset.length)}`);
}
console.log(`${[...characters].length} characters kept`);
