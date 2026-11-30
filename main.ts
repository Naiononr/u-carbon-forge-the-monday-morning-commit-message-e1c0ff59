// The Monday Morning Commit Message — make.fun entry.
// Writes one single-sentence git commit message explaining why
// production broke on Monday morning to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "fix: the service that ran flawlessly all weekend fell over Monday at 9:02 when the third user logged in";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, MESSAGE, "utf8");
