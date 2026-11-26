/* NusaStat — main.ts
 * One job: hand the site in. It copies app/ and screenshots/ from
 * this repository into the output directory and writes dossier.json
 * with buildDossier from vendor/makefun-frontend.ts.
 *
 * Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
 * The program uses only the Node standard library plus the kit's
 * dossier library, and writes the same bytes on every run.
 */

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const screenshotsDir = join(repoRoot, "screenshots");

/* Clear only the output directory's contents, never the directory
 * itself: in the grader /output may be a mount the program cannot
 * unlink, while its contents are always writable. */
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
mkdirSync(join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
cpSync(appDir, join(outDir, "app"), { recursive: true });
cpSync(screenshotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 }
});
writeFileSync(join(outDir, "dossier.json"), dossier);
