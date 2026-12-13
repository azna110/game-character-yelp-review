import { mkdirSync, writeFileSync } from "node:fs";

// One-line Yelp review, written by the potion merchant NPC, rating the
// player who hoards healing items "for the final boss" and then dies
// at full health without ever drinking one.
const LINE =
  "★☆☆☆☆ Hoards 99 potions 'for the final boss', then dies at full health carrying every one. I have a family to feed, hero.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
