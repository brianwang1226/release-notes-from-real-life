import { mkdirSync, writeFileSync } from "node:fs";

// one brutally honest changelog line about an everyday habit
const ENTRY =
  "v4.0.1: Inbox zero achieved. Deleted 12,483 unread emails. Three were from my boss. He noticed.";

// a changelog line is one line: 1 to 160 characters, nothing else
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  console.error(`entry must be one line of 1-160 characters, got ${chars}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote a ${chars}-character changelog line to entry.txt`);
