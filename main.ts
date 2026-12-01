// One line roasting a programming language.
// JavaScript's party trick: two numbers go in, a string comes out,
// and the whole room nods like that was the plan all along.
import * as fs from "node:fs";

const roasts: Record<string, string> = {
  JavaScript:
    "JavaScript: the only language where two plus two can equal a string, and everybody just nods like that was always the plan.",
};

const line = roasts["JavaScript"];
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
