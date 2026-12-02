// Midnight Honey-Butter Toast — make.fun entry
//
// One thick slice of white bread plus exactly four pantry staples
// (salted butter, cinnamon, honey, flaky sea salt). The twist: the
// bread is pan-fried butter-side down, so the butter itself fries
// the slice deep gold and crisp. Four minutes, one pan, no fuss.
//
// This script emits the recipe text to the entry file. It writes
// nothing into the repo directory and reads no other file.

import { writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The recipe is assembled from its five blocks so the structure stays
// readable; the joined output is byte-identical to the spec text.
function recipeBlocks(): string[] {
  return [
    "Midnight Honey-Butter Toast",
    "Take one thick slice of white bread. Spread 1 tablespoon of salted butter edge to edge and dust with 1/2 teaspoon of cinnamon.",
    "Lay the bread butter-side down in a cold pan over medium heat and fry 2 minutes until the underside is deep gold and crisp. Flip and toast 1 minute more.",
    "Lift it out, drizzle 1 tablespoon of honey over the hot crust so it pools and glistens, and finish with a pinch of flaky sea salt.",
    "Four minutes, one pan, no fuss — crisp outside, soft and steamy inside, sweet honey against salty butter.",
  ];
}

function assembleRecipe(): string {
  return recipeBlocks().join("\n\n");
}

function makeParentDir(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
}

function pickDestination(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) {
    return join(outDir, "entry.txt");
  }
  const outPath = process.env.OUTPUT_PATH;
  if (outPath) {
    return outPath;
  }
  const arg = process.argv[2];
  if (arg) {
    const candidate = isAbsolute(arg) ? arg : resolve(dirname(fileURLToPath(import.meta.url)), arg);
    if (existsSync(candidate) && statSync(candidate).isDirectory()) {
      return join(candidate, "entry.txt");
    }
    return candidate;
  }
  return "/output/entry.txt";
}

function main(): void {
  const destination = pickDestination();
  makeParentDir(destination);
  writeFileSync(destination, assembleRecipe(), "utf8");
}

main();
