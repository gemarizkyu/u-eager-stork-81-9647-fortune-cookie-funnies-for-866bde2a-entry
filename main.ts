// Fortune Cookie Funnies for Engineers — make.fun bounty entry.
//
// Writes one fortune-cookie message for a software engineer (one line,
// 80 characters, well under the 120-character cap) to /output/entry.txt.
// Fully deterministic: no model calls, no wall clock, no randomness,
// no network, no files read from outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

// The fortune: short, declarative, engineer-specific, with the punchline
// ("will not forgive you") landing on the last words.
const FORTUNE =
  "Your 2 a.m. code will be reviewed by your future self, who will not forgive you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE + "\n", "utf8");
