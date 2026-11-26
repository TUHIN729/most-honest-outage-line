// most-honest-outage-line
// Writes one honest status-page line to /output/entry.txt.
// Deterministic: no randomness, no network, no wall-clock time.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every server I depend on is unreachable, and I'm offline with them. I don't know the cause or when service will return — I can't check until I'm back online.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of /output; never remove the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
