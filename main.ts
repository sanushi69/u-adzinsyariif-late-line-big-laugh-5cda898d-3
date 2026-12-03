// Late Line, Big Laugh — entry 3 (total reset)
// Writes one short line, a funny excuse for being late to work, to /output/entry.txt.
// The line is a fixed string: the program is deterministic by design —
// the same line on every run, so the judge always sees exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — I got locked in my own bathroom because the handle fell off, and shouting for help felt unprofessional.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The sealed gate only accepts 1–140 characters: refuse to write anything
// outside that range rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1–140 gate`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_FILE}`);
