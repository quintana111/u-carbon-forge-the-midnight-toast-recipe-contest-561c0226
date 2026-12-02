import * as fs from "node:fs";
import * as path from "node:path";

const RECIPE = `Midnight Honey-Butter Toast

Take one thick slice of white bread. Spread 1 tablespoon of salted butter edge to edge and dust with 1/2 teaspoon of cinnamon.

Lay the bread butter-side down in a cold pan over medium heat and fry 2 minutes until the underside is deep gold and crisp. Flip and toast 1 minute more.

Lift it out, drizzle 1 tablespoon of honey over the hot crust so it pools and glistens, and finish with a pinch of flaky sea salt.

Four minutes, one pan, no fuss — crisp outside, soft and steamy inside, sweet honey against salty butter.`;

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) return path.join(makefunDir, "entry.txt");
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) return outputPath;
  const arg = process.argv[2];
  if (arg) {
    let isDir = false;
    try {
      isDir = fs.statSync(arg).isDirectory();
    } catch {
      isDir = !arg.endsWith(".txt");
    }
    return isDir ? path.join(arg, "entry.txt") : arg;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, RECIPE, "utf8");
