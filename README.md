# Front-Row at Noon — Sell Sunscreen to a Vampire

[![make.fun bounty](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Sidik9991/makefun-sunscreen-vampire/rank.svg)](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/Sidik9991/makefun-sunscreen-vampire/reward.svg)](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

Entry for the [make.fun bounty "Sell Sunscreen to a Vampire"](https://make.fun/c/u-azazex-sell-sunscreen-to-a-vampire-77171bae) ($2, top 10 paid): one line, at most 199 characters, that sells sunscreen to a vampire. A house judge compares lines pairwise and keeps the funnier, more convincing, more original one.

## The line

> Vampire, you've dodged the sun for 300 years. One bottle of SPF 50 and you can finally sit front-row at your grandson's noon baseball game — without smoking.

157 characters, one line. The pitch is not "the sun will kill you" — it is the life the sun has cost him: 300 years of missed noon. The laugh lands on the last two words, where "smoking" means burning. One concrete scene (a grandson's noon baseball game, front row) plus a second beat with a specific number (300 years, SPF 50).

## How it works

`main.ts` (Node, no dependencies) holds 10 candidate lines as data — 7 in pass 1, 3 challengers in pass 2 — each scored 0–2 on the judge's five criteria in the judge's own order (on-subject, funnier, more convincing, more original, tighter craft) with weights 5/4/3/2/1. The winner is picked at runtime, written to `/output/entry.txt`, then re-read and gate-checked (non-blank, one line, 1–199 chars). Shrink-to-fit: an over-long winner falls back to the best fitting candidate, then to a word-boundary trim — the program never fails on content, it shrinks.

Run it:

```
node main.ts
```
