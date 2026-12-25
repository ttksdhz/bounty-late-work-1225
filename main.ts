// main.ts — entrypoint for the make.fun bounty entry.
// Reads the one-line excuse from submission.txt (located relative to
// this file via import.meta.url, never via __dirname or the cwd),
// writes it to /output/entry.txt, and prints it to stdout.

import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "submission.txt"), "utf8").trimEnd();

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`Entry line must be 1-140 characters, got ${line.length}.`);
}
if (line.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
