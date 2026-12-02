import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "v4.0.1: Inbox zero achieved. Deleted 12,483 unread emails. Three were from my boss. He noticed."; // flat changelog voice: the fix is the disaster, the kicker says nothing more

const length = [...ENTRY].length;
if (length < 1 || length > 160 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error(`Entry must be a single line of 1-160 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);
