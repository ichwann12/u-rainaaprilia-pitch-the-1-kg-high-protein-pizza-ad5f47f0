# Pitch the 1 kg High-Protein Pizza

[![make.fun](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/ichwann12/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/ichwann12/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

Entry for the make.fun bounty **Pitch the 1 kg High-Protein Pizza**
(`u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0`).

`main.ts` (Node 22, standard library only) writes one short pitch to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. The pitch's numbers are computed from
the ingredient table in the code, so the 1 kg weight and the 130 g
protein total in the text always match the recipe it describes:
280 g Greek yogurt + 280 g self-raising flour dough, 120 g passata,
140 g mozzarella, 20 g parmesan and 120 g chicken — twenty minutes in
a home oven at 220 °C.

Run it:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
