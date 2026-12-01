import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Pitch the 1 kg High-Protein Pizza (make.fun, program/v1).
// The program writes one short pitch to <output>/entry.txt.
// The pitch's numbers are not typed in by hand: they are computed from
// the ingredient table below, so the protein total and the 1 kg weight
// in the text always match the recipe the text describes.

interface Ingredient {
  name: string;
  grams: number;
  proteinPer100g: number;
}

// Every gram of the kilo, accounted for. Protein per 100 g uses ordinary
// shop-bought values: 0%-fat Greek yogurt ~10 g, self-raising flour
// ~10 g, passata ~1 g, light mozzarella ~20 g, parmesan ~36 g, cooked
// chicken breast ~31 g. Totals: 1,000 g and ~130 g of protein.
const INGREDIENTS: Ingredient[] = [
  { name: "Greek yogurt", grams: 280, proteinPer100g: 10 },
  { name: "self-raising flour", grams: 280, proteinPer100g: 10 },
  { name: "tomato passata", grams: 120, proteinPer100g: 1 },
  { name: "light mozzarella", grams: 140, proteinPer100g: 20 },
  { name: "parmesan", grams: 20, proteinPer100g: 36 },
  { name: "chicken breast", grams: 120, proteinPer100g: 31 },
  { name: "olive oil, garlic, herbs and salt", grams: 40, proteinPer100g: 0 },
];

function totals(): { grams: number; protein: number } {
  let grams = 0;
  let protein = 0;
  for (const item of INGREDIENTS) {
    grams += item.grams;
    protein += (item.grams * item.proteinPer100g) / 100;
  }
  return { grams, protein };
}

function buildPitch(proteinGrams: number): string {
  // Per-slice protein is "over 30 g", not a rounded 33 g: four slices of
  // 32.5 g each must not add up to more than the 130 g total in the text.
  return (
    `One kilo of pizza. ${proteinGrams} grams of protein. No powder, no compromise — just real food. ` +
    `The crust is two-ingredient dough: 280g Greek yogurt folded into 280g self-raising flour, ` +
    `rolled thin, crisp at the edges, soft inside. Then 120g passata, 140g mozzarella that bubbles ` +
    `and browns, 20g parmesan, and 120g garlicky chicken. Twenty minutes in a home oven at 220°C ` +
    `and it comes out looking and smelling like a proper Friday-night pizza — except every slice ` +
    `eats like a gym meal. One kilo, four slices, over 30g of protein in every slice. Bake it tonight.`
  );
}

function outputDir(): string {
  // The grader sets MAKEFUN_OUTPUT_DIR (its /output). Never fall back to
  // MAKEFUN_BOT_DIR: the grader's bot path is read-only.
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  return "/output";
}

function main(): void {
  const { grams, protein } = totals();
  if (grams !== 1000) {
    throw new Error(`recipe must weigh exactly 1 kg, got ${grams} g`);
  }
  const proteinGrams = Math.round(protein);
  if (proteinGrams < 120 || proteinGrams > 140) {
    throw new Error(`protein total ${proteinGrams} g is not a believable high-protein kilo`);
  }

  const pitch = buildPitch(proteinGrams);
  if (pitch.length < 1 || pitch.length > 600) {
    throw new Error(`entry must be 1-600 characters, got ${pitch.length}`);
  }
  if (!pitch.trim()) throw new Error("entry must not be only white space");
  if (!pitch.includes("1 kg") && !pitch.includes("One kilo")) {
    throw new Error("pitch must keep the 1 kg pizza as its subject");
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, pitch, "utf8");

  // Keep the script-dir resolution honest: the program never assumes the
  // grader's working directory for anything it reads or writes.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  console.log(`wrote ${target} (${pitch.length} chars) from ${scriptDir}`);
}

main();
