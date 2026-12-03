// The One Percent Excuse — entry program.
//
// Writes the one line a laptop says to its owner as it dies at one
// percent battery, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space. The program validates the
// line against that gate before writing, so an invalid line can never
// reach the judge. The output is a fixed string, so repeated runs write
// byte-identical files.
//
// Run: node main.ts  (the grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 47 characters, one line.
// The laptop is not dying. It is resigning, with notice. The last
// percent is not a failure of the battery but a formal two weeks'
// notice handed to the owner: the machine quits on its own terms,
// politely, and on schedule. The joke turns "dying at one percent"
// into a workplace resignation, and the laptop owns every word of it.
const LINE =
  "Consider this one percent my two weeks' notice.";

const MAX_CHARS = 200;

function main(): void {
  const text = LINE.trim();

  // One line only: no line breaks, no narration, just the excuse.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 200 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
