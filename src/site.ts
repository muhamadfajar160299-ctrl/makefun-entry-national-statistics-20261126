// Assembles the complete USAStat site as a map of file name to file
// contents. main.ts writes this map into the harness output directory.

import { PAGE_FILES, renderPage } from "./pages.ts";
import { STYLES } from "./styles.ts";

export function buildSite(): Record<string, string> {
  const files: Record<string, string> = {};
  for (const file of PAGE_FILES) {
    files[file] = renderPage(file);
  }
  files["styles.css"] = STYLES;
  return files;
}
