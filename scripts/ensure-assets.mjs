#!/usr/bin/env node
/**
 * Prüft die Assets des AR-Archive-Submodules.
 * Das Archiv (/archive) ist ein eigenes Projekt und wird hier nicht geprüft.
 */
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let warnings = 0;

function warn(msg) {
  console.warn(`⚠ ${msg}`);
  warnings++;
}

const arArchiveDir = join(root, "apps/ar-archive");
if (existsSync(join(arArchiveDir, "package.json"))) {
  try {
    execSync("npm run verify", { cwd: arArchiveDir, stdio: "inherit" });
    console.log("AR Archive assets OK (Submodule).");
  } catch {
    warn(
      "AR-Archive-Assets fehlen.\n  git submodule update --init --recursive"
    );
  }
}

if (warnings > 0) {
  console.warn(`\n${warnings} Hinweis(e).\n`);
} else {
  console.log("Assets OK.\n");
}
