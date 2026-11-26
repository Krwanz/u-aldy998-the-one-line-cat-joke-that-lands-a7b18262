import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My cat knocked my coffee off the table, looked me dead in the eye, and I apologized.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
