// Out of Tokens, Mid-Sentence — make.fun bounty entry.
//
// Writes a single funny one-line error message (<= 140 characters, one line)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no environment secrets.
//
// The joke: the error message opens as a flat system error, then turns into
// an obituary for the sentence itself — survived by its opening clause,
// three commas, and a conclusion it never got to meet. The turn lands in
// the last few words, and the line is self-contained: no prior conversation
// is needed to get it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Error: out of tokens. This sentence is survived by its opening clause, three commas, and a conclusion it never got to meet.";

function main(): void {
  const entry = ENTRY.trim();
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
  // Verify what was actually written: re-read and compare byte for byte.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== entry + "\n") {
    throw new Error("verification failed: entry.txt does not match the entry");
  }
  console.log(`wrote ${entry.length}-character entry to ${join(outDir, "entry.txt")}`);
}

main();
