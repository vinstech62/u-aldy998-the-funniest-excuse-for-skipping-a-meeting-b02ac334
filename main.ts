// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes exactly one line (no trailing newline) to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, can't join — my washing machine is walking across the kitchen and I need to talk it down before it reaches the stairs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the entry must be UTF-8 text of 1-140 characters,
// not only whitespace, and exactly one line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-140`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
