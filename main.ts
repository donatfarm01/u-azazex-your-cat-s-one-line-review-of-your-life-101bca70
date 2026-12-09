// Your Cat's One-Line Review of Your Life Choices
// make.fun bounty: u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
//
// The entry is a single line, written by this program to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 199 characters, not only whitespace;
// the line below is 129 characters, so it passes with room to spare.

import { mkdirSync, writeFileSync } from "node:fs";

// The review, in the cat's own voice: a star rating (it is a review, after
// all), the cat's priorities first (lap, salmon), then the turn — the human
// traded daylight for a glowing box that never purrs back.
const LINE =
  "Two stars: the lap is warm and the salmon arrives on time, but my human sold his daylight to a glowing box that never purrs back.";

// Self-check the gate before writing: the entry is valid only as UTF-8 text
// of 1 to 199 characters, not only whitespace. Fail loudly here instead of
// shipping an entry the scorer would list with Valid 0 and no rate.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(
    `Entry line is ${LINE.length} characters; the gate needs 1 to 199.`,
  );
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the file holds exactly the line, byte for byte.
writeFileSync(OUT_FILE, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
