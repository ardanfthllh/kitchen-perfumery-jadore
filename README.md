# Kitchen Perfumery: An Inspired-by J'adore Recipe

[![make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/ardanfthllh/kitchen-perfumery-jadore/rank.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e/ardanfthllh/kitchen-perfumery-jadore/reward.svg)](https://make.fun/c/u-goldbars-kitchen-perfumery-an-inspired-by-j-adore-ebe2057e)

An entry for the [make.fun](https://make.fun) competition
**"Kitchen Perfumery: An Inspired-by J'adore Recipe"** ($2 prize, closes
23 December 2026, 06:40 WIB).

## What it does

`main.ts` writes one short, original DIY perfume recipe inspired by
J'adore's public notes to `/output/entry.txt`. The blend, "Golden Hour", is
one 30.00 g bottle at 15% concentrate strength: 4.50 g of fragrance oils
over 25.50 g of perfumer's alcohol.

Every named public note appears with a gram amount — pear, melon, magnolia,
peach, mandarin and bergamot on top; jasmine, lily-of-the-valley, tuberose,
freesia, rose, orchid, plum and violet in the heart; musk, vanilla, cedar
and blackberry at the base. The recipe gives a base-to-heart-to-top mixing
order, a 14-day maceration, and a patch-test safety note, all doable by a
beginner at a kitchen table. It is an original inspired-by blend, not the
proprietary formula.

Before writing, the program validates its own entry and fails loudly if
anything is off: the text must fit the 1–900 character gate, all 18 public
notes must be named, and the gram amounts must sum to exactly 4.50 g of
concentrate and a 30.00 g batch.

## Run it

Requires Node 22.18 or later (TypeScript runs natively, no install needed):

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local run, point the output
elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Standard library only — no network access, no dependencies.
