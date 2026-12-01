import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology: no genuine regret anywhere in it.
// The cup was occupying the warmest spot on the desk, so the cat evicted
// it, as is its right. One sentence, cat's point of view, punch at the end.
const LINE =
  "Sorry about the coffee in your keyboard — it was occupying the warmest spot on your desk, so I evicted it, as is my right.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
