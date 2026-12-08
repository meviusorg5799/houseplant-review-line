import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "entry.txt");
if (!existsSync(source)) {
  throw new Error(`entry.txt missing next to main.ts (looked in ${scriptDir})`);
}
const entry = readFileSync(source, "utf-8");
if (!entry.trim()) {
  throw new Error("entry.txt is empty or only whitespace; a valid entry needs 1-199 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf-8");
