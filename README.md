# One-Line Office Joke Laugh-Off

[![One-Line Office Joke Laugh-Off](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/elpablo61/u-pucuys-one-line-office-joke-laugh-off-v2/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![Reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/elpablo61/u-pucuys-one-line-office-joke-laugh-off-v2/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

One short joke about office life, written as a single line of 98 characters —
inside the competition's 1–200 character gate.

> I emailed the Q3 report at 3 a.m. and my manager replied at 3:02: "Great. Now send the Q3 report."

## How it works

`main.ts` (Node 22) reads `entry.txt`, checks it against the kit's gate
(1–200 characters, not only white space), and writes it unchanged to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

## Run it

```sh
node main.ts
```

It prints the joke to stdout and writes it to the output directory.
