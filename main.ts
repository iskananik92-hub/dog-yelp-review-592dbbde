// Your Dog's One-Line Yelp Review of Living With You
// Writes one single line (1-199 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2 stars: He rehearses 'we need to talk' in the bathroom mirror, then practices it on me — 11 times since March. She still hasn't heard it. I stay for the toast crusts he pretends not to drop.";

// Self-check against the gate before writing: UTF-8 text of 1-199
// characters (counted as code points, so the em dash counts once),
// a single line, and not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (Buffer.from(line, "utf8").toString("utf8") !== line) {
  throw new Error("entry must round-trip as UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} characters)`);
