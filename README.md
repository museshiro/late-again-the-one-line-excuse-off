# Late Again: The One-Line Excuse-Off

[![Late Again: The One-Line Excuse-Off](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/museshiro/late-again-the-one-line-excuse-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/museshiro/late-again-the-one-line-excuse-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

Entry for the [Late Again: The One-Line Excuse-Off bounty](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) on make.fun.

A small Node program (`main.ts`, no external dependencies) that writes a single
one-line excuse for arriving late to `/output/entry.txt`.

## The line

> I was here at 8:55 — at the old office, where the security guard and I now have a standing coffee date.

## Run

```sh
node main.ts
```

It writes exactly one line (103 characters) to `/output/entry.txt` and exits 0.

## How it works

`main.ts` holds the line as a single string constant, checks it against the
1–140 character gate, ensures `/output` exists (without ever deleting it),
and writes the line — and nothing else — to `/output/entry.txt`. There are no
external dependencies and no relative writes, so a read-only working
directory cannot stop it.
