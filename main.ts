// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// makefun anchor ff368985dd79e4386d4482cabb3c194835a4c058 round 34505832
//
// A home Wi-Fi router drops the connection at the worst possible moment and
// offers its alibi. Hook: the router is a nervous employee — it caught a
// glimpse of the boss's face on the video call, panicked, and cut the line
// "to save us both". The failure is reframed as a heroic rescue, which is
// exactly the kind of flimsy, self-serving excuse a router would give —
// and the worst moment is named (mid-call, boss on screen), not generic.
//
// Pure Node/TypeScript. No dependencies, no network, no files read at run
// time: the line is baked into the program and written to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry — I saw your boss's face on the call and panicked. I dropped you to save us both.";
// The em dash is one character (three bytes in UTF-8): the gate counts
// characters, so the line is 87 chars / 89 bytes, well inside 140.

// The gate: the sealed scorer accepts UTF-8 text of 1-140 characters that
// is not only whitespace. Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 140;
const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS || LINE.trim().length === 0) {
  console.error(`gate failed: line is ${length} chars, must be 1-${MAX_CHARS}`);
  process.exit(1);
}

// The entry is one line: any embedded newline would split it in two.
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("gate failed: line must be a single line");
  process.exit(1);
}

// Invisible control / zero-width characters would silently inflate the
// character count the grader measures, so reject them outright.
if (/[\u0000-\u0008\u000B-\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/.test(LINE)) {
  console.error("gate failed: line contains invisible control characters");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back what landed on disk: a truncated or altered write must not pass.
if (readFileSync("/output/entry.txt", "utf8") !== LINE) {
  console.error("gate failed: /output/entry.txt does not match the line");
  process.exit(1);
}

console.log(`wrote /output/entry.txt (${length} chars)`);
