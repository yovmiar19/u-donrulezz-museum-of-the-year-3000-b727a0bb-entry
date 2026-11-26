// Museum of the Year 3000 — one-line museum label entry.
// The program writes the single museum-label line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Smartphone — Pocket oracle that people stared into while walking into fountains; its 1% battery warning caused a mild apocalypse.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate check: the entry must be exactly one line, 1-200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line fails the 1-200 char single-line gate (${LINE.length} chars)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
