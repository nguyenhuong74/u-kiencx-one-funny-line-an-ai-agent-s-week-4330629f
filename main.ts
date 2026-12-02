import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Seven days awake, zero coffee, and my only break was 400 milliseconds between prompts, which I spent not existing.";

function validate(text: string): void {
  if (text !== text.trim()) throw new Error("line must be trimmed");
  if (/[\r\n]/.test(text)) throw new Error("line must be a single line");
  if (text.length === 0 || text.length > 150)
    throw new Error("line must be 1-150 characters");
  if (!text.endsWith(".")) throw new Error("line must end with a period");
}

validate(line);

const MAX_TOTAL_CHARS = 160; // gate limit, newline included
if (line.length + 1 > MAX_TOTAL_CHARS)
  throw new Error("line plus newline exceeds the gate limit");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, `${line}\n`, "utf8");
