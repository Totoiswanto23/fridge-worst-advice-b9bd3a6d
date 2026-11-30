// Your Fridge's Worst Advice — make.fun bounty entry.
// Writes one line of terrible advice from a well-meaning fridge to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "That yogurt expired Tuesday, but the light in here never lies: if it still glows, it's still good. Eat it, I believe in you.";

function fail(reason: string): never {
  throw new Error(`Invalid entry: ${reason}`);
}

// Gate: a single line, 1-280 characters, not only whitespace.
// The fridge means well — it just trusts its own light a little too much.
if (MESSAGE.includes("\n") || MESSAGE.includes("\r")) {
  fail("entry must be a single line");
}
if (MESSAGE.length < 1 || MESSAGE.length > 280) {
  fail(`entry must be 1-280 characters, got ${MESSAGE.length}`);
}
if (MESSAGE.trim().length === 0) {
  fail("entry must not be only whitespace");
}
if (MESSAGE !== MESSAGE.trim()) {
  fail("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
// No trailing newline: the gate counts every character in the file.
writeFileSync(outPath, MESSAGE, "utf8");
console.log(`Wrote ${MESSAGE.length} characters to ${outPath}`);
