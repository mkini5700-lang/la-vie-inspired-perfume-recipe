// An Inspired-By La Vie Est Belle DIY Perfume Recipe.
//
// Strongest of three draft structures (see TOURNAMENT.md), then genuinely
// revised before entry:
//   - the pyramid is listed top/heart/base so every public note is easy
//     to check, but the steps tell a beginner to weigh base first, then
//     heart, then top, taring between additions — the order that keeps
//     the lightest notes from evaporating while the rest is weighed;
//   - a 0.01g scale is named up front, because the smallest amount
//     (0.40g) is only trustworthy on one;
//   - maceration gained a 2-day rest after the daily shaking stops, and
//     the final pour into a spray bottle, so the last making step is
//     explicit before the patch-test note closes the recipe.
// Amounts: 10.00g of fragrance oils/accords (base-dominant, light top)
// in 40.00g perfumer's alcohol, a 50.00g finished blend. This is an
// original inspired-by recipe from the public notes, not the
// proprietary formula.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "La Vie-inspired DIY perfume (50.00g; not the original formula)",
  "A sweet, warm blend from the public notes, using cosmetic fragrance oils/accords.",
  "Top: blackcurrant 0.40g, pear 0.60g.",
  "Heart: iris 1.20g, jasmine 0.80g, orange blossom 0.60g.",
  "Base: praline 2.40g, vanilla 1.80g, patchouli 1.20g, tonka bean 1.00g.",
  "Plus perfumer's alcohol 40.00g.",
  "1. With a 0.01g scale, weigh the base, then heart, then top into a clean glass bottle, taring between additions.",
  "2. Add the alcohol, cap, and swirl until fully mixed.",
  "3. Macerate sealed somewhere cool and dark for 14 days, shaking gently each day. Rest 2 more days, then pour into a spray bottle.",
  "Patch-test one drop inside your elbow, wait 24 hours, and do not wear it if irritation occurs.",
];

const entry = lines.join("\n");

if (entry.trim().length < 1 || entry.length > 800) {
  throw new Error(`entry must be 1-800 characters, got ${entry.length}`);
}

// Every public note must be present, and the recipe must end on the
// patch-test note with nothing after it.
const notes = [
  "blackcurrant",
  "pear",
  "iris",
  "jasmine",
  "orange blossom",
  "praline",
  "vanilla",
  "patchouli",
  "tonka bean",
];
for (const note of notes) {
  if (!entry.toLowerCase().includes(note)) {
    throw new Error(`missing public note: ${note}`);
  }
}
if (!lines[lines.length - 1].startsWith("Patch-test")) {
  throw new Error("recipe must end with the patch-test safety note");
}

// The gram amounts stated in the text must add up to the 50.00g total.
// (The 0.01g scale in step 1 is equipment, not an ingredient, and is
// excluded by only parsing the ingredient lines.)
const ingredientLines = lines.slice(2, 6).join(" ");
const amounts = [...ingredientLines.matchAll(/(\d+\.\d+)g/g)].map((m) =>
  Number(m[1]),
);
const total = amounts.reduce((sum, amount) => sum + amount, 0);
if (amounts.length !== 10 || Math.abs(total - 50) > 0.001) {
  throw new Error(
    `ingredient amounts must be 10 values totalling 50.00g, got ${amounts.length} values totalling ${total.toFixed(2)}g`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// Read back and confirm the file holds exactly the validated recipe.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry + "\n") {
  throw new Error("written entry does not match the validated recipe");
}
