import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: one cold brew concentrate recipe within the 180
// character cap. Every judge criterion is packed in: exact grams and
// both ratios (1:5 steep, 1:2 dilution, landing at a balanced 1:15
// drinking strength), a concrete grind cue, an exact fridge steep,
// ordered plain-English steps, and two bitterness levers — 0.5g salt
// in the steep and the pro secret, never squeeze the grounds.
const entry =
  "100g breadcrumb-coarse coffee +500g cold water +0.5g salt (1:5): stir in jar, cover, fridge 18h. Paper-filter, dilute 1:2 (100g+200g water) over ice. Secret: never squeeze grounds.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
