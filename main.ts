// Kitchen Perfumery: An Inspired-by Black Opium Recipe
//
// Design notes, against the brief (short recipe, within 1000
// characters, grams per ingredient, mixing steps, maceration and
// curing time, patch-test safety notes; inspired by the publicly
// known notes only, not any proprietary formula):
//   - Batch maths: 4.5g of aromatic material in 25.5g perfumer's
//     alcohol is a 30g batch at 15% concentration, a normal eau de
//     parfum strength that a beginner can weigh on a 0.01g scale.
//   - Bitter before sweet: coffee absolute (1.2g) outweighs vanilla
//     absolute (1.0g) and is blended first, so the coffee reads dark
//     and bitter with vanilla rounding it, instead of a sweet cafe
//     drink. The adjustment rule protects that balance: if coffee
//     fades, add coffee, never more vanilla.
//   - Structure: patchouli and cedarwood anchor the base; jasmine
//     and orange blossom carry the white-floral heart; pear (a
//     fragrance oil, since there is no natural pear essential oil)
//     and pink pepper give the bright, spicy opening.
//   - Time and safety are part of the recipe, not footnotes: 14 days
//     maceration with daily shaking, 7 days curing after bottling,
//     a 24-hour inner-elbow patch test, and supplier usage limits.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Ingredient grams; the validator checks they sum to the 30g batch.
const INGREDIENTS: Array<[string, number]> = [
  ["Coffee absolute", 1.2],
  ["vanilla absolute", 1.0],
  ["jasmine absolute", 0.5],
  ["orange blossom absolute", 0.4],
  ["pear fragrance oil", 0.5],
  ["pink pepper oil", 0.2],
  ["patchouli oil", 0.4],
  ["cedarwood oil", 0.3],
  ["perfumer's alcohol", 25.5],
];

const RECIPE = [
  "Inspired-by Black Opium, small 30g batch (not the proprietary formula):",
  "Coffee absolute 1.2g, vanilla absolute 1.0g, jasmine absolute 0.5g, " +
    "orange blossom absolute 0.4g, pear fragrance oil 0.5g, pink pepper " +
    "oil 0.2g, patchouli oil 0.4g, cedarwood oil 0.3g, perfumer's " +
    "alcohol 25.5g.",
  "Weigh on a 0.01g scale into a clean amber glass bottle. Stir coffee " +
    "and vanilla first until fully blended - coffee stays dark and " +
    "bitter, vanilla only rounds it - then add patchouli and cedar, " +
    "then jasmine, orange blossom, pear and pink pepper. Pour in " +
    "alcohol slowly, cap, shake 30 seconds.",
  "Macerate in a cool dark place 14 days, shaking daily; cure 7 more " +
    "days after bottling before wearing. If coffee fades, next batch " +
    "add 0.1g coffee, not more vanilla.",
  "Safety: patch-test on inner elbow, wait 24 hours, stop if " +
    "irritated; avoid eyes and broken skin, keep away from heat/flame " +
    "and children, and follow each supplier's usage limits.",
].join("\n");

const REQUIRED = [
  "coffee", "vanilla", "jasmine", "orange blossom", "pear",
  "pink pepper", "patchouli", "cedar", "Macerate", "cure",
  "patch-test",
];

function check(recipe: string): void {
  if (!/^[\n -~]+$/.test(recipe)) {
    throw new Error("recipe must be plain ASCII");
  }
  if (recipe.length > 1000) {
    throw new Error(`recipe is ${recipe.length} characters, over the 1000 limit`);
  }
  const total = INGREDIENTS.reduce((sum, [, grams]) => sum + grams, 0);
  if (Math.abs(total - 30) > 0.001) {
    throw new Error(`ingredient grams sum to ${total}, not the 30g batch`);
  }
  const lower = recipe.toLowerCase();
  for (const token of REQUIRED) {
    if (!lower.includes(token.toLowerCase())) {
      throw new Error(`recipe is missing required detail: ${token}`);
    }
  }
  for (const [name, grams] of INGREDIENTS) {
    if (!recipe.includes(`${grams.toFixed(1)}g`)) {
      throw new Error(`recipe is missing the gram weight for ${name}`);
    }
  }
}

check(RECIPE);
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, RECIPE + "\n", "utf8");
console.log(RECIPE);
console.log(`(${RECIPE.length} characters, written to ${out})`);
