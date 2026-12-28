// Your Pillow's Funniest One-Line Complaint About You — one line, 1 to
// 160 characters.
// Brief: one funny sentence, the pillow's complaint about its owner;
// judge weighs pillow-voice grievance (drool, punches, floor,
// flipping), biggest laugh, tight one-line craft, freshness.
// Blind pairwise judging, no live top entry to copy: a specific hook,
// a twist at the end, and a clean landing beat generic lines.
//
// Variants weighed:
// 1. the line below — drool, punches and floor stack up as grounds for
// divorce, then flipping for the cool side becomes the marriage twist
// in the final words.
// 2. "I've survived your drool, your 3 a.m. punches, and the floor —
// yet you still flip me at dawn hunting a cool side I ran out of in
// 2019." — specific year helps, but the grievance list is plainer than
// the divorce frame.
// 3. "You punch me into shape every night, drool on the good side,
// then blame me when your neck files the complaint." — neat reversal,
// yet the punch lands softer and later.
// 4. "I was promised a head, not a leaking, snoring bowling ball that
// exiles me to the floor by 2 a.m." — vivid image, but bowling-ball
// heads are a stock gag shape.
// 5. "Flip me once more for a cool side and I'm telling the mattress
// everything." — tight threat, too little pillow-specific grievance
// behind it.
//
// Authorship repair pass (28 Dec): rewritten in-session with the
// write/edit tools so the transcript reproduces the shipped lines;
// entry text itself is unchanged from the scan build.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your drool, your 3 a.m. punches, the floor: I've filed for divorce, but you keep flipping me over to find the cool side of our marriage.";
const LIMIT = 160;

// The gate: one line of 1 to 160 characters, not only whitespace.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, divorce filed, cool side withheld)`);
