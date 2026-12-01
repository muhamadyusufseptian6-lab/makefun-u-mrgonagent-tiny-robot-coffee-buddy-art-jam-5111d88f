// Tiny Robot Coffee Buddy Art Jam — make.fun entry
// Copies the generated robot-buddy picture (entry.png) to $MAKEFUN_OUTPUT_DIR/entry.png.
// Node 22, stdlib only, deterministic: the output is byte-identical to entry.png.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoDir, "entry.png"), join(outputDir, "entry.png"));
