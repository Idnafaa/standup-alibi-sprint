import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The alibi: the lock got the update, the human got the interrogation, and the
// only witness who could clear him is a goldfish from childhood.
const alibi =
  "Sorry I missed standup, my smart lock updated overnight and spent the morning asking me security questions only my childhood goldfish could answer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = outDir.endsWith("/") ? outDir + "entry.txt" : outDir + "/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, alibi, "utf8");
console.log(alibi);
