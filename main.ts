import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Morning Commit Message — one sentence, in the voice of a git
// commit message, explaining why production broke on Monday morning.
// The joke lands on the reversal: the health check only monitors itself,
// so it stayed green all weekend while production was dying unnoticed.
// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, so the line
// is written with no trailing newline and no extra whitespace.
const LINE =
  "fix: production is down because the health check only checks itself, and it has been green all weekend";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
