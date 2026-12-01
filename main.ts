// One-Line Language Roast — make.fun entry.
// Writes one original single-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `JavaScript: the only language where [] + [] is an empty string, [] + {} is an object, and somehow, either way, it's your fault.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
