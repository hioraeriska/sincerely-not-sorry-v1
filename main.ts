import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology: no genuine regret anywhere in it.
// The cup was occupying the warmest spot on the desk, so the cat evicted
// it, as is its right. One sentence, cat's point of view, punch at the end.
const LINE =
  "Sorry about the coffee in your keyboard — it was occupying the warmest spot on your desk, so I evicted it, as is my right.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to the sandbox default.
function resolveOutDir() {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = resolveOutDir();
// Write the apology exactly as-is: no trailing newline, so the entry
// stays at its smallest byte size for the tie-break.
function writeEntry(dir, text) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

writeEntry(outDir, LINE);
