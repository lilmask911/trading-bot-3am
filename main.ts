import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3:00 AM status: still holding. The coin is down 40%, my confidence is up 12%, and one of us is lying to the other.";

const length = [...entry].length;
if (length < 1 || length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(entry);
console.log(`(${length} characters)`);
