// Rejected Olympic Sports — make.fun entry.
//
// Writes one funny single-line sport the Olympics rejected to the
// absolute path /output/entry.txt. The grader mounts the repository
// read-only, so a relative output/ directory would fail with exit 1;
// the absolute path is the whole point of this file's shape.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a broadcast-plausible event name, one absurd twist, and
// judging criteria that land the punchline before the line ends.
// Three attempts, one space, no mirrors — and the scoreboard is
// counted in cones that survive the final reverse.
const LINE =
  "Men's Competitive Parallel Parking: three attempts, one space, no mirrors — judged on angle, audacity, and how many cones survive.";

// The sealed scorer's gate: UTF-8 text, 1 to 200 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line of text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// One line of run output, so the run record shows what was written
// without anyone having to open the file to check.
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
