// Pitch the 1 kg High-Protein Pizza
// Writes one short pitch for the 1 kg high-protein pizza recipe
// to /output/entry.txt. Deterministic, no network, no file reads.
//
// Protein math behind the pitch (whole 1 kg pizza, ~130 g protein):
//   Greek-yogurt dough: 200 g yogurt (~20 g) + 200 g flour (~20 g)
//   150 g mozzarella (~33 g) + 30 g parmesan (~11 g)
//   150 g char-grilled chicken (~46 g); sauce and veg make up the
//   remaining weight to exactly 1 kg. Per slice (1 of 8): ~16 g.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch, kept as one sentence per line so the source stays
// multi-line and readable. Joined without separators: each line
// already ends with the space that separates it from the next.
const PITCH_LINES: string[] = [
  "One kilo of pizza, 130 grams of protein, and not a single sad bite. ",
  "The secret is a Greek-yogurt dough: 200 g yogurt kneaded with 200 g flour, ",
  "baked into a golden, chewy crust. ",
  "Then 150 g mozzarella and 30 g parmesan melt over rich tomato sauce, ",
  "with 150 g char-grilled chicken, sweet peppers and mushrooms piled on top. ",
  "Twelve minutes in a 220\u00B0C home oven and it comes out blistered, ",
  "bubbling, smelling like a pizzeria. ",
  "Cut it into eight \u2014 16 g of protein a slice. ",
  "A whole kilo of real pizza, crisp-edged and cheese-pulling, ",
  "that just happens to hit your macros.",
];

const ENTRY_PATH = "/output/entry.txt";

function main(): void {
  const pitch = PITCH_LINES.join("");
  mkdirSync(dirname(ENTRY_PATH), { recursive: true });
  writeFileSync(ENTRY_PATH, pitch, "utf8");
}

main();
