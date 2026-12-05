// Your Alarm Clock's Resignation Letter, In One Line.
// Writes the one-line resignation letter to /output/entry.txt.
// Node 22, standard library only; no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Dear Owner, my exit interview is complete: six years of 6 a.m. starts, " +
  "and I rate your waking 'unsatisfactory'. My last ring is Monday. " +
  "The snooze button keeps the job \u2014 it earned it.";

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 199 characters,
// not only white space, on a single line. Fail loudly rather than write
// an entry the gate would refuse.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
}
if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
