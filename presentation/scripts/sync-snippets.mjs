// Mirrors /demo/src/patterns into /presentation/snippets so slides can do
//   <<< @/snippets/stagger.tsx#stagger-list-before
//
// The demo app is the only source of truth. Files here are copies, byte for
// byte, so #region markers and line numbers stay aligned with what runs.
// Never hand-edit anything in snippets/ — this script overwrites it.
//
// Runs automatically on `predev` and `prebuild`. If /demo is not present
// (a standalone deploy of /presentation), it leaves the committed copies
// alone and exits clean rather than failing the build.

import { existsSync } from "node:fs";
import { copyFile, mkdir, readdir, unlink } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const demo = resolve(root, "../demo");
const source = resolve(demo, "src/patterns");
const target = resolve(root, "snippets");

// Two files the deck quotes are shipped artifacts rather than patterns. Next's
// file conventions pin them to src/app by name, so they cannot live alongside
// the patterns, and the details section has to show the real ones rather than
// a retyped copy. Listed explicitly so adding a third is a decision.
const ARTIFACTS = ["src/app/icon.svg", "src/app/opengraph-image.tsx"];

if (!existsSync(source)) {
  console.warn(
    `[snippets] ${source} not found. Keeping the committed copies in snippets/.`,
  );
  process.exit(0);
}

await mkdir(target, { recursive: true });

// .css and .svg as well as .tsx: some regions are a CSS rule, and one slide
// quotes a whole SVG file, which has no comment syntax Slidev can region on.
const mirrored = (name) =>
  name.endsWith(".tsx") || name.endsWith(".css") || name.endsWith(".svg");

const copies = [
  ...(await readdir(source)).filter(mirrored).map((name) => [
    join(source, name),
    name,
  ]),
  ...ARTIFACTS.map((rel) => [resolve(demo, rel), basename(rel)]),
];

for (const [from, name] of copies) {
  await copyFile(from, join(target, name));
}

// Drop mirrored files whose source is gone, so a renamed pattern fails loudly
// in the deck instead of silently serving a stale copy.
const wanted = copies.map(([, name]) => name);
const existing = (await readdir(target)).filter(mirrored);
const stale = existing.filter((f) => !wanted.includes(f));
for (const file of stale) {
  await unlink(join(target, file));
}

console.log(
  `[snippets] ${wanted.length} synced from demo` +
    (stale.length ? `, ${stale.length} stale removed (${stale.join(", ")})` : ""),
);
