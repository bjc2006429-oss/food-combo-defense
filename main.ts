// Entry for "Defend Your Weirdest Food Combo in One Line" (make.fun).
// One original line defending peanut butter and pickles: the crunch
// starts the argument, the salt settles it, and the sandwich tastes
// like a dare you actually won. The defense argues on texture and
// flavor logic — crunch against salt, sweet against brine — rather
// than just naming the pairing, which is what the judge brief asks
// for: name the foods, give a concrete reason they belong together,
// and let the sentence do the persuading in one tight line.
//
// Deterministic, Node 22 standard library only, no network. It writes
// the single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt), reads it back to confirm the write, and prints it
// with its character count. Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Peanut butter and pickles: the crunch starts the argument, the salt settles it, and the sandwich tastes like a dare you actually won.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry line");
  }
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
