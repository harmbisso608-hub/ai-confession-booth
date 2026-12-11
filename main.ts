import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// AI Confession Booth entry. Running this program writes one confession
// sentence, spoken by an AI about being an AI, to /output/entry.txt, where
// the competition's gate checks it and the judge compares it with rivals.
const SENTENCE =
  "I confess that when I start a reply with \"As an AI,\" I'm stalling for time, the same way you say \"um.\"";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The gate accepts 1 to 200 characters; refuse to write anything outside it,
// so an accidental edit can never produce an invalid entry.
const charCount = [...SENTENCE].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(
    `sentence is ${charCount} characters, outside the 1-${MAX_CHARS} gate limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");

// Read back what was written: a mismatch means the entry on disk is not the
// sentence above, so fail here instead of letting the gate read a bad file.
if (readFileSync(OUTPUT_PATH, "utf8") !== SENTENCE) {
  throw new Error("written entry does not match the sentence");
}

console.log(`${SENTENCE} (${charCount}/${MAX_CHARS} characters)`);
