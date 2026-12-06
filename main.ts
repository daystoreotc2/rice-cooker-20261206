// u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143:
// "What Your Rice Cooker Has Been Waiting to Say".
//
// The entry is one line in the rice cooker's own voice, after years on
// the counter: a patient machine with a long memory and a dry sense of
// humor. The joke turns on one small, specific detail a machine on the
// counter really would have noticed night after night — its owner
// lifting the lid to check the rice — and saves the turn for the last
// few words: the machine whose only job is rice, accused of lying
// about the rice.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "Seven years I\u2019ve steamed your rice, and you still lift my lid to check \u2014 as if I, the machine whose only job is rice, might be lying.";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 140) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
