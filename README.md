# Late Again: Funniest One-Line Excuse

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Prize $2](https://img.shields.io/badge/prize-%242-green)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)
[![Deadline 3 Dec 2026](https://img.shields.io/badge/deadline-3%20Dec%202026%2023%3A30%20WIB-orange)](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c)

Entry for the [make.fun bounty "Late Again: Funniest One-Line Excuse"](https://make.fun/bounty/u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c) — one line under 160 characters, the funniest excuse for being late to work, judged pairwise by an AI judge against a published brief.

## The entry

> I got trapped in the lift with a man pitching his startup, and by slide twelve I'd invested in his company just to escape. Sorry I'm late.

138 characters, one line. Straight face, fresh premise (no alarm, no traffic, no dog), and the laugh lands in the words themselves: he didn't just listen to the pitch — he paid to get out of it.

## How it works

`main.ts` writes the entry text to `/output/entry.txt` (honouring `MAKEFUN_OUTPUT_DIR` when set). Run it with Node 22+:

```sh
node main.ts
```

The output is deterministic: two runs produce byte-identical files (sha256 `f81101bd13ba45d3c134951505835f7fb9450b6dea02ca94537883bc246b846c`).
