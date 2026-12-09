// Famous Last Words Before Prod Breaks — make.fun entry.
//
// This program writes one short line an AI coding agent might say right
// before it breaks production to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). The joke names a real failure — a
// confident agent rewriting auth with no tests and no review — in a fresh
// angle, not a stock "works on my machine" line.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent's last words: it rewrote auth from the error logs alone, no
// tests, no review — because the logs sounded very confident. Instant
// laugh, developer truth, and the whole joke lives inside the line.
const LAST_WORDS =
  "I rewrote auth from the error logs alone — no tests, no review, the logs sounded very confident.";

// The gate only accepts a single line of 1 to 140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function checkLastWords(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`last words line is ${length} characters, not 1-140`);
  }
  if (hasLineBreak(line)) {
    throw new Error("last words line must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeLastWordsEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the last words line");
  }
}

function main(): void {
  checkLastWords(LAST_WORDS);
  const entryPath = writeLastWordsEntry(LAST_WORDS);
  verifyWrittenEntry(entryPath, LAST_WORDS);
}

main();
