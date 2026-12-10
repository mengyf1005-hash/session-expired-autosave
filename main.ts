// session-expired-autosave — one-liner entry for make.fun
// "Your Session Has Expired: The One-Line Version That Hurts" (u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
//
// Reads the entry line from line.txt (UTF-8) and writes it verbatim to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// That entry.txt is the judged artifact: 1-199 chars, one line.
// Guard: the line is validated (non-empty, no newline, at most 199 chars)
// before anything is written, so a bad line.txt fails loudly instead of
// producing an invalid entry. Deterministic: no network, no randomness,
// no trailing newline added.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "line.txt"), "utf8");

// Guard: refuse to write an entry the gate would reject.
if (line.length === 0) {
  console.error("error: line.txt is empty");
  process.exit(1);
}
if (line.includes("\n") || line.includes("\r")) {
  console.error("error: line.txt must be a single line with no newline");
  process.exit(1);
}
if ([...line].length > 199) {
  console.error(`error: line.txt is ${[...line].length} chars, over the 199-char limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// MAKEFUN_OUTPUT_DIR is a directory, not a file: the entry always lands in
// entry.txt inside it. A caller that passes a file path by mistake gets a
// directory created there instead of a silently overwritten file.
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
