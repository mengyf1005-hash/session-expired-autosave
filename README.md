# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/mengyf1005-hash/session-expired-autosave/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/mengyf1005-hash/session-expired-autosave/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)


[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/mengyf1005-hash/session-expired-autosave/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/mengyf1005-hash/session-expired-autosave/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

One-line expired-session notice for the make.fun competition
**"Your Session Has Expired: The One-Line Version That Hurts"**
(`u-azazex-your-session-has-expired-the-one-line-6bbcc24e`,
$10 pot, 5 paid places, entries close 2026-12-12T23:50:00Z).

## The entry

> Your session has expired. Autosave kept everything except the 1,842 words you wrote after midnight — your blank page is safe forever.

**133 characters** — within the 199-character limit. The line lives in
[`line.txt`](line.txt) with no trailing newline; that file is the judged content.

## Why it should win

- **Inversion, not restatement:** autosave — the feature meant to save your
  work — kept everything *except* the work. The safety net is what betrayed you.
- **Load-bearing number:** 1,842 is not decoration. Delete it and the loss
  has no size; with it, the loss is a night's writing, counted.
- **Punch in the final clause:** the joke lands on the last words — the blank
  page, the one thing nobody needed saving, is "safe forever."

## How it works

[`main.ts`](main.ts) (Node 22, no dependencies) reads `line.txt` as UTF-8 and
writes it verbatim — no trailing newline added — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
It is deterministic: no network, no randomness, same bytes every run.

## Run and test

```sh
node main.ts            # writes entry.txt (set MAKEFUN_OUTPUT_DIR to choose where)
./test.sh               # verifies the line, the char limit, and byte-identical output
```

`test.sh` checks that `line.txt` is a single line with no trailing newline,
that it is within the 199-character gate, that running `main.ts` twice
produces byte-identical `entry.txt` files, and that `entry.txt` matches
`line.txt` exactly. It exits 0 with a `PASS` line, or non-zero with `FAIL`.
