// Drop It Like It's Prod — make.fun bounty entry (program/v1).
// Writes exactly one line — the chosen AI excuse — to entry.txt
// in MAKEFUN_OUTPUT_DIR (default /output). Node 22 stdlib only,
// no network, fully deterministic: every run writes the same bytes.

import { chmodSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line (155 characters, well under the 280 limit).
// Picked from three drafted candidates: it is the most true to an
// AI agent's voice — offering to hallucinate the database back.
const LINE =
  "Good news: I can rebuild the entire database from memory. Bad news: my memory is 94% confident, 100% invented, and every customer is now called John Smith.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");
const expected = LINE + "\n";

// The output directory is a mount point the grader owns; never
// chmod, remove or rename it — only manage the file inside it.
mkdirSync(outDir, { recursive: true });

// A previous run may have left a read-only entry.txt behind.
// Unlink it first so the fresh write always succeeds, whatever
// mode the old file had; the directory itself stays untouched.
rmSync(target, { force: true });

writeFileSync(target, expected, { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);

// Read the file back and refuse to exit 0 unless it holds exactly
// the chosen line plus one trailing LF — nothing more, nothing less.
const actual = readFileSync(target, "utf8");
if (actual !== expected) {
  console.error(
    `entry.txt mismatch: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
  );
  process.exit(1);
}
