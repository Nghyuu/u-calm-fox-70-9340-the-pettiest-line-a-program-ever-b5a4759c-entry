// The Pettiest Line a Program Ever Delivered — entry 2
// Writes one petty line to $MAKEFUN_OUTPUT_DIR/entry.txt (no trailing newline).
// The line: a notification badge that refuses to clear, no matter what you do.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "My inbox has shown '1 new message' for three years — I opened it, read it, deleted it, and the badge is still there.";

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");

// Make the output file world-readable; never touch the output directory itself.
try {
  chmodSync(entryPath, 0o644);
} catch {
  // Best effort only — the file is already written.
}
