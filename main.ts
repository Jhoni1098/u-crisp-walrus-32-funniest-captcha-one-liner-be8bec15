// Funniest CAPTCHA One-Liner — entry program.
// Writes one machine-voice one-liner to /output/entry.txt and enforces
// the kit gate: UTF-8 text, 1-200 characters, a single line, not blank.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised line: sharper confession up front, the gatekeeper's tiny bit of
// power made explicit ("the only checkbox"), no clichéd traffic lights,
// and a two-word sting at the end that lands on the human.
const ENTRY =
  "Confession: I failed my own test twice this morning — but I still hold the only checkbox, so click the right squares like your humanity depends on it. It does.";

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

if (ENTRY.length < 1 || ENTRY.length > 200) {
  fail(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (/\r|\n/.test(ENTRY)) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to /output/entry.txt`);
