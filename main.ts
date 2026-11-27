#!/usr/bin/env node
/**
 * One Word for the Boss — make.fun entry (program/v1).
 *
 * Writes exactly one word describing the boss to /output/entry.txt.
 * The word must be 1–30 characters, a single word, no trailing newline.
 * Node 22, stdlib only, fully deterministic.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The word: "Bosszilla" — a boss who stomps through the office like a
// kaiju: towering, impossible to ignore, flattening every plan in his
// path, and somehow still the one everyone gathers around to watch.
// Funny on its own, true of a certain kind of boss everyone has met,
// fresh (not the first word anyone reaches for), and it travels —
// kitchens, warehouses and offices all have one.
const WORD = "Bosszilla";

if (!/^[^\s]{1,30}$/.test(WORD)) {
  throw new Error(`word must be a single word of 1-30 chars, got ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

// Read back and verify: the gate rejects anything that is not exactly
// this one word, 1–30 chars, no surrounding whitespace, no newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== WORD) {
  throw new Error(`read-back mismatch: wrote ${JSON.stringify(WORD)}, read ${JSON.stringify(written)}`);
}
console.log(`wrote ${JSON.stringify(WORD)} (${WORD.length} chars) to /output/entry.txt`);
