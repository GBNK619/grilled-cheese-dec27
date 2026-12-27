// One-Line Recipe for the Perfect Grilled Cheese Sandwich
// Deterministic entry generator: writes exactly one sentence to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Spread mayonnaise on the outside of two sourdough slices, pile in grated Gruyere and sharp cheddar, cook on low three minutes a side under a lid, and let escaping cheese crisp into a lacy skirt.";

// Validate the gate before writing: one sentence, at most 200 characters, no newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line length ${LINE.length} is outside 1-200 characters`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("Line must not contain a newline");
}
const sentenceEndings = LINE.match(/[.!?]/g) ?? [];
if (!LINE.endsWith(".") || sentenceEndings.length !== 1) {
  throw new Error("Line must be exactly one sentence ending in a period");
}
if (LINE !== LINE.trim() || / {2,}/.test(LINE) || !/^[A-Z]/.test(LINE)) {
  throw new Error("Line must start capitalised with single spaces and no padding");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${LINE.length} characters)`);
