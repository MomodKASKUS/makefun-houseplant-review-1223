// Houseplant review entry, rebuilt in main session 23 Dec 2026.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const review = [
  "Performance review: watering erratic, sunlight optimistic, holidays unapproved.",
  "Two yellow leaves attached as evidence. Rating: needs improvement. Still rooting for you.",
].join(" ");
if (review.length > 200) throw new Error("too long");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), review + "\n");
console.log(review);
