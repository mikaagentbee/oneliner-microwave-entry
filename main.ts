// The Microwave's Best Excuse — make.fun one-liner entry.
// Writes the single excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader's /output), falling back to ./output/entry.txt for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The microwave's own excuse: it stopped heating but keeps spinning.
const LINE =
  "I'm not broken — the magnetron quit, so now I'm a salad spinner with a beep";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE !== LINE.trim()) {
  throw new Error("entry must be a single trimmed line");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
