// Entry for the make.fun bounty "Your Cat's Name and Why It's Called That: One Line".
// The program writes a single line of plain text to /output/entry.txt:
// the cat's name and the real reason behind it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a cat's name and the story behind it, in one breath.
// Chairman Meow claimed the best chair in the house the day he moved in
// and has held the seat ever since, running every meeting from my lap.
const LINE =
  "Chairman Meow, because he claimed my chair the day he moved in and now runs every meeting from my lap, staring down the camera.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace, and exactly one line. The line is written with no
// trailing newline, so the file holds one line and nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`line must be 1-280 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read it back and confirm what landed on disk matches byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}
console.log(`Wrote ${written.length} characters to ${outPath}`);
