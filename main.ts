// USAStat entrypoint.
//
// Renders the seven-page U.S. National Statistics Portal and writes the
// finished files into the output directory named by the harness through
// MAKEFUN_OUTPUT_DIR, falling back to /output when it is not set.
// Standard library only; no new dependencies.

import process from "node:process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildSite } from "./src/site.ts";

// The harness names the output directory through the environment. An
// empty or missing value means the default location.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return "/output";
}

const outDir = resolveOutputDir();

const files = buildSite();
const names = Object.keys(files).sort();
mkdirSync(outDir, { recursive: true });
for (const name of names) {
  writeFileSync(join(outDir, name), files[name], "utf8");
}
console.log("USAStat: wrote " + names.length + " files to " + outDir);
