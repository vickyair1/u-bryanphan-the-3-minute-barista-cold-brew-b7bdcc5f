import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "100g coarse coffee, 500g cold water (1:5), 0.5g salt in jar.",
  "Cover, fridge 18h.",
  "Paper-filter; secret: never squeeze grounds.",
  "Dilute 1:2 (100g cold concentrate+200g water) over ice.",
];
const entry = steps.join(" ");
if (entry.length < 1 || entry.length > 180 || !entry.trim()) {
  throw new Error(`entry length ${entry.length} out of range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.length);
