import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Keep the joke's three beats readable; join with exactly one ASCII space.
const setup = "Three days, 412 print statements, and one rubber duck promoted to staff engineer.";
const turn = "The bug was an invisible Unicode space I had pasted from a forum at 3 a.m.";
const kicker = "I kept the space. It is load-bearing now.";
const entry = [setup, turn, kicker].join(" ");

const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 240) {
  throw new Error("Entry must contain 1–240 Unicode code points.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be whitespace-only.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
