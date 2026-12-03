import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Contract, in short: entry.txt holds exactly one joke on one line; this
// script copies those bytes verbatim into the output directory and echoes
// them, adding nothing and trimming nothing, so what the judge reads is
// exactly what is stored.
// One-Line Office Joke Laugh-Off: write the single joke in entry.txt to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), exactly as stored.
const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");

// Gate guard, mirroring the kit's sealed scorer: UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly instead of shipping an
// entry the judge would never see.
const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry.txt is ${chars} characters; gate requires 1 to 200`);
}
if (entry.trim().length === 0) {
  throw new Error("entry.txt is only white space; gate requires real text");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry.txt must be a single line; it contains a line break");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
