import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BUG: App deleted the only copies of all 214 of my wedding photos seconds after I tapped 'Delete all 214 photos' to free up space, and it only asked me if I was sure once";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
