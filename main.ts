// The 3 A.M. refactor commit message, in one line.
// Writes the entry text to the grader's output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "refactor(auth): replaced twelve login checks with one very trusting bouncer; he recognizes faces, vibes, and anyone named Admin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
