import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry — I deployed the fix for the bug we didn't have, and now the bug we did have has a friend.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

console.log(line.trim());
