// invent-word: writes one invented word + one-line definition to entry.txt.
// Competition: u-deranalabs-invent-a-word-we-need-17a020e0 ("Invent a Word We Need").
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace. The entry is a single line: the word, its part of speech, and a
// one-line definition.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The coinage: "ghostdraft" — a message you write, perfect, then delete
// instead of sending. A gap every phone user knows: the drafted reply that
// never leaves the keyboard.
const ENTRY =
  "ghostdraft (n.) \u2014 a message you write, perfect, then delete instead of sending.";

const MAX_CHARS = 140;

// Count Unicode code points, as the gate counts characters.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `entry is ${charCount} characters, outside the 1..${MAX_CHARS} gate`,
  );
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The word itself must be one token before the part-of-speech marker.
const word = ENTRY.split(" ")[0];
if (!/^[a-z]+$/.test(word)) {
  throw new Error(`invented word ${JSON.stringify(word)} is not a single lowercase word`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back what was written and re-check it: the file on disk must be
// byte-for-byte the guarded text, so a bad write can never slip through.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the guarded entry text");
}
if ([...written].length !== charCount) {
  throw new Error("entry.txt char count changed after writing");
}
console.log(`wrote ${charCount} characters to ${outPath}`);
