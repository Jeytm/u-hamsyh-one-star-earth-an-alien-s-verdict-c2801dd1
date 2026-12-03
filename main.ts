import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of planet Earth, filed by a disappointed alien tourist.
// Gate: /output/entry.txt must be UTF-8 text of 1-250 characters, at most two sentences.
const entry: string =
  "Booked the blue planet package and the air was complimentary, but the locals charge rent for a place to sleep and then make you crawl home in metal boxes that barely move. One star; would not orbit again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
console.log(entry);
