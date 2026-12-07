// Nasi Goreng Kampung — one concrete Indonesian recipe, written to entry.txt.
// The program takes no input and always writes the same tested recipe.

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `NASI GORENG KAMPUNG — smoky, sweet-savoury fried rice that tastes like a Jakarta street stall at dusk.
Serves 2 · 20 minutes

INGREDIENTS
3 cups cold day-old jasmine rice; 2 eggs; 150g chicken thigh, diced; 3 shallots, 3 garlic cloves, 2 red chillies, finely chopped; 2 tbsp kecap manis; 1 tbsp soy sauce; 1 tsp shrimp paste; 2 spring onions, sliced; 1 lime; oil; salt.

1. Heat 2 tbsp oil in a wok over high heat until it shimmers. Fry one egg sunny-side up until crisp at the edges; set aside.
2. Same wok, medium-high: fry shallots, garlic, chillies and shrimp paste for 2 minutes, until fragrant and golden.
3. Add the chicken; cook 4 minutes until browned and cooked through.
4. Turn the heat to high. Add the rice, breaking up clumps; fry 3 minutes until the grains dance and smell toasty.
5. Stir in the kecap manis and soy sauce; toss 1 minute until every grain is glossy amber.
6. Taste; add salt or a squeeze of lime. Serve mounded, crowned with the egg and spring onions.`;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  // Clear only the contents of the output directory, never the directory itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  const text = RECIPE.trim() + "\n";
  if (text.trim().length < 1 || text.trim().length > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${text.trim().length}`);
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);
}

main();
