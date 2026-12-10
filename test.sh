#!/usr/bin/env bash
# Tests for the session-expired one-liner entry.
# Checks: (a) line.txt is a single line with no trailing newline,
# (b) its character count is within the 199-char gate,
# (c) running main.ts twice produces byte-identical entry.txt,
# (d) entry.txt matches line.txt exactly.
# Exits 0 on pass, non-zero on fail, with a clear PASS/FAIL line.
set -u
cd "$(dirname "$0")"

fail() { echo "FAIL: $1"; exit 1; }

# (a) Single line, no trailing newline: wc -l counts newlines, so a
# one-line file with no trailing newline reports 0 lines.
[ -f line.txt ] || fail "line.txt is missing"
[ "$(wc -l < line.txt)" -eq 0 ] || fail "line.txt must be a single line with no trailing newline"
last_byte="$(tail -c 1 line.txt | od -An -tu1 | tr -d ' ')"
[ "$last_byte" != "10" ] || fail "line.txt ends with a trailing newline"

# (b) Character count within the 199-char gate.
count="$(node -e 'const fs = require("fs"); process.stdout.write(String([...fs.readFileSync("line.txt", "utf8")].length));')"
[ "$count" -le 199 ] || fail "line.txt is $count chars, over the 199-char limit"
echo "line.txt: $count chars (limit 199)"

# (c) + (d) Run main.ts twice into a scratch dir and compare bytes.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
export MAKEFUN_OUTPUT_DIR="$tmp/out"
node main.ts || fail "first run of main.ts failed"
cp "$tmp/out/entry.txt" "$tmp/first.txt"
node main.ts || fail "second run of main.ts failed"
cmp -s "$tmp/first.txt" "$tmp/out/entry.txt" || fail "two runs of main.ts produced different entry.txt files"
cmp -s line.txt "$tmp/out/entry.txt" || fail "entry.txt does not match line.txt byte for byte"

echo "PASS: line.txt is a single line ($count chars, no trailing newline); main.ts is deterministic and entry.txt matches line.txt exactly"
exit 0
