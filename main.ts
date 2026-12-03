// The One Percent Excuse
//
// A laptop at one percent battery does not die. It resigns.
// With its last breath of charge it hands its owner a formal
// two weeks' notice, like any employee walking out the door.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one line, spoken by the laptop to its owner.
const line = "Consider this one percent my two weeks' notice.";

// The gate, checked before anything is written:
// a single line, between 1 and 200 characters, not only whitespace.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length < 1 || line.length > 200) {
  throw new Error("entry must be 1 to 200 characters");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

// Write to $MAKEFUN_OUTPUT_DIR/entry.txt, default /output/entry.txt.
// Create the directory first, then write only there.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
