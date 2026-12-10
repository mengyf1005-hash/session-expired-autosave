// session-expired-autosave — one-liner entry for make.fun
// "Your Session Has Expired: The One-Line Version That Hurts" (u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
//
// Reads the entry line from line.txt (UTF-8) and writes it verbatim to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// That entry.txt is the judged artifact: 1-199 chars, one line.
// Deterministic: no network, no randomness, no trailing newline added.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "line.txt"), "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// MAKEFUN_OUTPUT_DIR is a directory, not a file: the entry always lands in
// entry.txt inside it. A caller that passes a file path by mistake gets a
// directory created there instead of a silently overwritten file.
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
