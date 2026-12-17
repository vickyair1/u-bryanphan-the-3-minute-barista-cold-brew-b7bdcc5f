import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const partA = "100g coarse coffee+500g cold water (1:5)+0.5g salt. ";
const partB = "Stir 10s, cover jar, fridge 18h. ";

const partC = "Paper-filter; never squeeze grounds (bitterness). ";
const partD = "Dilute 1:2: 100g brew + 200g water over ice.";

const entry = partA + partB + partC + partD;
const count = [...entry].length;
if (count < 1 || count > 180) {
  throw new Error(`entry length ${count} outside 1-180`);
}
const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
console.log(count);
