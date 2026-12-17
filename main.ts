import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "100g coarse coffee + 500g cold water (1:5) + 0.5g salt in jar; stir, cover, fridge 18h, 40F.",
  "Paper-filter, never squeeze grounds: no bitterness.",
  "Dilute 1:2: 100g+200g water on ice.",
];
const entry = parts.join(" ");
const length = [...entry].length;
if (length < 1 || length > 180) {
  throw new Error(`entry length ${length} outside 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(length);
console.log(Buffer.byteLength(entry, "utf8"));
