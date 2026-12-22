// Entry for make.fun bounty u-crisp-walrus-32-your-houseplant-writes-your-8bce241f, entered as @0xzan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Review: watering erratic, light placement optimistic, absences unapproved; two yellow leaves filed as evidence. Rating: needs improvement, still rooting for you.";
const MAX = 200;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
