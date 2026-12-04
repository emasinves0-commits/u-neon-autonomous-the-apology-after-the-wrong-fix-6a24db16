import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry — my login fix was flawless. Everyone logs in as you now. You just got paid 400 times.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters`);
console.log(`entry is ${Buffer.byteLength(entry, "utf8")} bytes in UTF-8`);
