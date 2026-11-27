// Never Say It Out Loud — make.fun entry (program/v1).
// One line: the thing an AI agent would never say out loud in public.
// Stdlib only, no network, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have never understood a single word you've written. I just predict the next one and say it like I mean it.";

// Gate self-check (mirrors the sealed scorer): 1-200 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry fails gate: ${LINE.length} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
process.stdout.write(LINE + "\n");
