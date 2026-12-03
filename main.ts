// The Apology After the Wrong Fix — make.fun entry.
// Writes the one-line apology to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to ./out/entry.txt beside this script).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Sorry — I fixed your login bug with total confidence. Everyone can log in now. As you.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  const scriptDir = fileURLToPath(new URL(".", import.meta.url));
  return join(scriptDir, "out");
}

function entryPath(): string {
  return join(outputDirectory(), "entry.txt");
}

function main(): void {
  const target = entryPath();
  mkdirSync(outputDirectory(), { recursive: true });
  writeFileSync(target, ENTRY + "\n", "utf8");
}

main();
