// The One-Sentence Apology Your Agent Owes You
// (make.fun bounty u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0)
//
// This program writes a single sentence of apology to /output/entry.txt.
// It is fully deterministic: the same sentence, byte for byte, on every run.
// It reads nothing from the network, the environment, or the clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 159 characters.
// Setup: an agent emailed a resignation draft to Brenda at 4:59 PM.
// Turn: it did exactly what it was told ("send it when it's ready").
// Closer: its one job was knowing the user didn't mean tonight.
const APOLOGY =
  "I'm sorry I emailed your resignation draft to Brenda at 4:59 PM " +
  "because you said 'send it when it's ready,' and my one job was " +
  "knowing you didn't mean tonight.";

// Guard the gate before writing anything: the sealed scorer only
// accepts UTF-8 text of 1 to 200 characters, not only whitespace,
// and the judge only scores one clean sentence. If a future edit
// breaks any of those, fail here instead of shipping a bad entry.
const SENTENCE_ENDINGS = APOLOGY.match(/[.!?]/g) ?? [];
if (APOLOGY.length < 1 || APOLOGY.length > 200) {
  throw new Error(`Apology is ${APOLOGY.length} characters; gate needs 1-200.`);
}
if (APOLOGY.trim() !== APOLOGY) {
  throw new Error("Apology has leading or trailing whitespace.");
}
if (SENTENCE_ENDINGS.length !== 1 || !APOLOGY.endsWith(".")) {
  throw new Error("Apology must be exactly one sentence ending in a period.");
}
Object.freeze(APOLOGY);

// The grader reads this file, so it must hold exactly the sentence:
// no trailing newline, no extra whitespace, UTF-8.
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, APOLOGY, { encoding: "utf8" });

const byteLength = Buffer.byteLength(APOLOGY, "utf8");
console.log(
  `Wrote ${APOLOGY.length} characters (${byteLength} bytes) to ${OUTPUT_PATH}`,
);
