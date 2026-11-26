// Texts From Your Future Self — make.fun entry.
//
// The program writes one funny text message from the writer's future
// self to /output/entry.txt: a single line, under 200 characters,
// with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "hey, it's you from 2041. the succulent you named Kevin and never water just outlived us both. it left you the apartment in its will.";

// The gate only accepts 1–200 characters, one line, not only whitespace,
// so refuse to emit anything that would fail it instead of writing it.
const lines = ENTRY.split("\n");
if (ENTRY.length < 1 || ENTRY.length > 200 || lines.length !== 1 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} chars, ${lines.length} line(s)`);
}

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
