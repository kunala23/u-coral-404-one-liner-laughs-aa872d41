// One-Liner Laughs — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes exactly one funny line to /output/entry.txt. No network, no
// secrets, no input files: the line is a constant baked into this
// program, so the output is identical on every run. The gate is 1-200
// characters of non-whitespace UTF-8 text; this entry is 103
// characters, comfortably inside it, and the check below enforces
// that bound at runtime so a future edit cannot silently break it.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for
// /output; unset, the program writes /output/entry.txt as graded.)

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I bought a houseplant to learn responsibility; it died while I was still reading the care instructions.";

// Fail loudly instead of writing an out-of-gate entry.
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.trim().length === 0) {
  throw new Error(`Entry must be 1-200 non-whitespace characters, got ${JOKE.length}`);
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Create the output directory (if needed) and write the entry in one
// place, so the write path is easy to audit and reuse.
function writeEntry(path, text) {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(path, text, "utf8");
}

writeEntry(OUT_FILE, JOKE);
console.log(`Wrote ${JOKE.length} characters to ${OUT_FILE}`);
