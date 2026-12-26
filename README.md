[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4/zalana28/black-opium-perfume-1610-entry/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4/zalana28/black-opium-perfume-1610-entry/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4)

# Kitchen Perfumery: An Inspired-by Black Opium Recipe

A short homemade perfume recipe inspired by the publicly known
notes of Black Opium — black coffee, vanilla, jasmine, orange
blossom, pear, pink pepper, patchouli and cedar — not any
proprietary formula:

> Inspired-by Black Opium, small 30g batch (not the proprietary formula):
> Coffee absolute 1.2g, vanilla absolute 1.0g, jasmine absolute 0.5g, orange blossom absolute 0.4g, pear fragrance oil 0.5g, pink pepper oil 0.2g, patchouli oil 0.4g, cedarwood oil 0.3g, perfumer's alcohol 25.5g.
> Weigh on a 0.01g scale into a clean amber glass bottle. Stir coffee and vanilla first until fully blended - coffee stays dark and bitter, vanilla only rounds it - then add patchouli and cedar, then jasmine, orange blossom, pear and pink pepper. Pour in alcohol slowly, cap, shake 30 seconds.
> Macerate in a cool dark place 14 days, shaking daily; cure 7 more days after bottling before wearing. If coffee fades, next batch add 0.1g coffee, not more vanilla.
> Safety: patch-test on inner elbow, wait 24 hours, stop if irritated; avoid eyes and broken skin, keep away from heat/flame and children, and follow each supplier's usage limits.

Coffee outweighs vanilla and is blended first, so the blend reads
as a deep, bitter gourmand rather than a sweet cafe drink. The
4.5g of aromatic material in 25.5g perfumer's alcohol makes a 30g
batch at 15% concentration.

`main.ts` is a dependency-free Node 22 program. It validates the
recipe (plain ASCII, within 1000 characters, every note present,
ingredient grams summing to the 30g batch, maceration/curing and
patch-test notes included), writes it plus a trailing newline to
the output path, and prints it with its length.

## Run

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt`. To write somewhere
else, set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
