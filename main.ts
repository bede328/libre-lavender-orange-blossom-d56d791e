// Libre-inspired kitchen perfumery: one 30 g bottle, all amounts in grams.
// Original inspired-by blend from the public notes; lavender leads twice.
import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Libre-Inspired Lavender & Orange Blossom, one 30 g bottle",
  "Original inspired-by blend, not the proprietary formula; lavender leads twice.",
  "Top: lavender oil 0.90 g, mandarin 0.70 g, blackcurrant bud absolute 0.15 g, petitgrain 0.35 g.",
  "Heart: lavender oil 0.60 g, orange blossom absolute 0.80 g, jasmine absolute 0.50 g.",
  "Base: musk 0.70 g, vanilla absolute 0.60 g, cedarwood 0.40 g, ambergris accord 0.30 g.",
  "Perfumer's alcohol 24.00 g. Fragrance 6.00 g + 24.00 g = 30.00 g (20% EDP).",
  "Mix at a kitchen table: weigh base, heart, then top on a 0.01 g scale into glass; add alcohol, swirl, funnel into a 30 ml spray bottle.",
  "Macerate dark and cool 14 days, swirling daily in week one; rest 48 hours before wearing.",
  "Patch test: dab inner elbow, wait 24 hours, stop if irritated. Keep from flame and eyes.",
];

const text = lines.join("\n");
if (text.length < 1 || text.length > 800) {
  throw new Error(`entry length ${text.length} outside 1..800`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
